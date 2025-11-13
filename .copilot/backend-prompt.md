You are GitHub Copilot. Focus only on the BACKEND portion of the "askit" project (backend/). Your goal is to validate, fix, and harden the Node/Express + MongoDB backend so that all REST APIs work correctly and are production-ready. Work incrementally and make minimal, safe edits.

Context:

- Repo root: backend/ (or backend code may be at root/backend)
- Tech: Node.js, Express, Mongoose, JWT auth, bcrypt, dotenv, CORS
- Expected folder layout:
  /backend
  ├── server.js
  ├── /config/db.js
  ├── /models (User, Question, Answer)
  ├── /routes (authRoutes, questionRoutes, answerRoutes)
  ├── /controllers (authController, questionController, answerController)
  ├── /middleware (authMiddleware, errorMiddleware)
  └── .env

Deliverables (make edits and add tests where appropriate):

1. Connectivity & config
   - Ensure `config/db.js` uses mongoose.connect with proper options and graceful error handling
   - Validate MONGO_URI usage and provide helpful error messaging when missing

2. Authentication
   - Verify register/login routes create user, hash passwords with bcrypt, and return JWTs (access token). Add refresh token flow if missing.
   - Ensure JWT secret used from env and token expiration set
   - Implement authMiddleware that validates token and attaches user to req.user

3. API routes & controllers
   - Ensure routes exist and controllers handle CRUD:
     - POST /api/auth/register
     - POST /api/auth/login
     - GET /api/questions
     - POST /api/questions (auth required)
     - GET /api/questions/:id (should populate answers and author)
     - POST /api/answers (auth required)
     - PUT /api/questions/:id/vote (auth required) – toggles upvote/downvote per user
   - Add robust validation for inputs and return 400 on invalid payloads
   - Use async/await with try/catch and central error middleware to format errors

4. Testing & scripts
   - Add basic integration tests (supertest + jest) for auth and questions endpoints (happy path)
   - Add npm scripts: server, test, start, dev (with nodemon)

5. Production readiness
   - Add process.exit handling and graceful shutdown for DB
   - Ensure CORS allows frontend origin (config via env)
   - Add static serving of frontend build when NODE_ENV=production (serve frontend/dist from Express)

6. Security & best practices
   - Rate-limit authentication endpoints (express-rate-limit)
   - Sanitize inputs (express-mongo-sanitize) and set security headers (helmet)
   - Do not log secrets; include structured logging (morgan) in dev only

Testing & verification instructions to output:

- Commands to start backend and run tests
- Example curl or HTTPie requests for login/register and create question (include headers)
- Environment variable list and example .env.example

Constraints:

- If a major missing piece requires adding many files, explain the minimal next steps and provide the code for one file at a time.
- Keep changes backward-compatible with current frontend (token shape: { token } or { accessToken } – prefer accessToken).

When you finish, summarize changed files and test results. If you encounter missing dependencies, list exact packages to install.
