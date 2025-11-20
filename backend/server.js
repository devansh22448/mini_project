require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const { connectDB, closeDB } = require('./config/db');
const passport = require('passport');
const { initPassport } = require('./config/passport');

const authRoutes = require('./routes/authRoutes');
const questionRoutes = require('./routes/questionRoutes');
const answerRoutes = require('./routes/answerRoutes');
const commentRoutes = require('./routes/commentRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const adminRoutes = require('./routes/adminRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const { connectRedis } = require('./config/redis');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect DB
connectDB().catch((err) => {
  console.error('Failed to connect to DB on startup:', err.message);
  // proceed but app will likely fail for DB ops
});
// Connect Redis (optional)
connectRedis();

// Middlewares
app.use(helmet());
// sanitize inputs
try {
  const mongoSanitize = require('express-mongo-sanitize');
  app.use(mongoSanitize());
} catch (e) {
  console.warn('express-mongo-sanitize not installed');
}
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(express.json({ limit: '5mb' }));
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
initPassport();
app.use(passport.initialize());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
});
app.use(limiter);

// Routes
app.use('/api/auth', authRoutes);
// Google OAuth endpoints
app.get('/api/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
app.get(
  '/api/auth/google/callback',
  passport.authenticate('google', { session: false, failureRedirect: '/login' }),
  async (req, res) => {
    try {
      const { generateAccessToken, generateRefreshToken } = require('./utils/generateToken');
      const user = req.user;
      const accessToken = generateAccessToken({ id: user._id, role: user.role });
      const refreshToken = generateRefreshToken({ id: user._id });
      user.refreshToken = refreshToken;
      await user.save();
      // Redirect back to frontend with tokens as query params if FRONTEND_URL defined
      const frontend = process.env.FRONTEND_URL || null;
      if (frontend) {
        const url = new URL(frontend);
        url.searchParams.set('accessToken', accessToken);
        url.searchParams.set('refreshToken', refreshToken);
        url.searchParams.set('userId', String(user._id));
        return res.redirect(url.toString());
      }
      res.json({ user: { id: user._id, name: user.name, email: user.email }, accessToken, refreshToken });
    } catch (e) {
      res.status(500).json({ message: 'OAuth processing failed' });
    }
  }
);
app.use('/api/questions', questionRoutes);
app.use('/api', answerRoutes);
app.use('/api', commentRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/uploads', uploadRoutes);
const voteRoutes = require('./routes/voteRoutes');
const tagRoutes = require('./routes/tagRoutes');
app.use('/api', voteRoutes);
app.use('/api/tags', tagRoutes);

app.get('/', (req, res) => res.json({ ok: true, app: 'askit backend' }));

// Error handler
// use central error handler
const errorHandler = require('./middleware/errorMiddleware');
app.use(errorHandler);

const server = app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// Graceful shutdown
const shutdown = async (signal) => {
  console.log(`Received ${signal}. Shutting down gracefully...`);
  server.close(async (err) => {
    if (err) {
      console.error('Error closing server:', err);
      process.exit(1);
    }
    try {
      await closeDB();
      if (typeof connectRedis === 'function') {
        const { client } = require('./config/redis');
        if (client && client.isOpen) await client.quit();
      }
    } catch (e) {
      console.warn('Error during shutdown:', e.message);
    }
    process.exit(0);
  });
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

// Socket.io (notifications placeholder)
const io = require('socket.io')(server, {
  cors: { origin: '*' },
});
io.on('connection', (socket) => {
  console.log('Socket connected:', socket.id);
  socket.on('identify', (userId) => {
    try {
      socket.join(String(userId));
    } catch (e) {}
  });
  socket.on('disconnect', () => console.log('Socket disconnected:', socket.id));
});

module.exports = { app, io };
