# askit

askit — a MERN Quora-like app scaffold (backend + frontend)

This repository provides a production-minded scaffold implementing the core of a question-answer platform.

Quick start (development):

1. Copy env files

- Backend: `cp backend/.env.example backend/.env` and adjust values

2. Start with Docker Compose (recommended):

- `docker-compose up --build`

This starts MongoDB, Redis, the backend (http://localhost:5000) and the frontend (http://localhost:3000).

3. Seed sample data (optional)

- `docker-compose exec backend npm run seed`

Manual local start:

- Backend: cd backend && npm install && npm run dev
- Frontend: cd frontend && npm install && npm run dev

Production notes:

- Backend has JWT auth (access + refresh tokens), rate-limiting, helmet, CORS.
- Frontend uses Vite + React, Tailwind, Redux Toolkit and axios.
- Dockerfiles and docker-compose are included for containerized runs.
- Add Cloudinary credentials to backend `.env` to enable uploads.

What's implemented:

- Auth (register/login/refresh/logout)
- Questions: list, details, create
- Basic seed data
- Socket.IO skeleton for notifications

Next recommended work:

- Implement answers, comments, votes, notifications persistence
- Add Cloudinary file uploads and image handling
- Add Redis caching and rate limit by IP in prod
- Add tests (Jest + Supertest) and GitHub Actions for CI
