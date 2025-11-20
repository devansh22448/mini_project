const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");
const passport = require('passport');

router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/refresh", authController.refresh);
router.post("/logout", protect, authController.logout);

// Google OAuth
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback', passport.authenticate('google', { session: false, failureRedirect: '/login' }), (req, res, next) => {
  // Forward to server-wide handler (defined in server.js) if needed, or respond here
  try {
    const { generateAccessToken, generateRefreshToken } = require('../utils/generateToken');
    const user = req.user;
    const accessToken = generateAccessToken({ id: user._id, role: user.role });
    const refreshToken = generateRefreshToken({ id: user._id });
    user.refreshToken = refreshToken;
    user.save().then(() => {
      const frontend = process.env.FRONTEND_URL || null;
      if (frontend) {
        const url = new URL(frontend);
        url.searchParams.set('accessToken', accessToken);
        url.searchParams.set('refreshToken', refreshToken);
        url.searchParams.set('userId', String(user._id));
        return res.redirect(url.toString());
      }
      return res.json({ user: { id: user._id, name: user.name, email: user.email }, accessToken, refreshToken });
    })
    .catch((e) => next(e));
  } catch (e) {
    next(e);
  }
});

module.exports = router;
