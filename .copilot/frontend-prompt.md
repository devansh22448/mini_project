You are GitHub Copilot. Focus only on the FRONTEND portion of the "askit" project (frontend/). Your goal is to review, fix, and enhance the React + Vite + Tailwind frontend so it is visually modern (Quora-like), fully functional with static/demo data and integrates cleanly with the backend APIs. Work incrementally and produce minimal, safe edits.

Context:

- Repo root: frontend/
- Tech: React 18, Vite, Tailwind CSS, React Router v6, Axios, Redux Toolkit (optional)
- Existing mock data in src/data (questions, users, answers, tags)
- Primary pages: Home, Question (detail), Ask, Login, Register, Profile, Tags
- Current theme palette: primary #0A2328 (dark), accent #3AAFA9
- Ensure code style matches existing project (Tailwind classes + simple React components)

Deliverables (make edits in the repo and keep changes small per commit):

1. UI polish & layout
   - Improve Login & Signup pages: centered card, logo, tagline, inputs with focus states, primary button accent #3AAFA9
   - Ensure responsive design for mobile/tablet
   - Add small animations/transitions for buttons and cards

2. Dark/Light theme
   - Add ThemeContext (or use existing context) that toggles theme and persists choice to localStorage
   - Apply Tailwind dark classes where necessary and define theme utilities in tailwind.config.js if missing
   - Add a toggle control to Navbar and ensure it reflects theme across pages

3. Routing & UX
   - Ensure all routes defined in `src/App.jsx` are valid and rendered wrapped with Layout
   - Add Suspense + lazy for heavy pages and a small spinner component for fallback
   - Add global Toast (react-hot-toast) for success/error messages and wire to API responses

4. Data & API integration
   - Prefer existing static data for offline/demo rendering; when API is available, fall back to live endpoints
   - Ensure Ask form posts to `/api/questions` with proper Authorization header if user logged in
   - Ensure Question page fetches answers and shows votes, author, and created time (use src/utils/timeAgo.js if present)

5. Accessibility & small tests
   - Add aria-labels to forms and inputs; ensure buttons are accessible
   - Add 2 unit tests (Jest + React Testing Library) for Login form renders and Ask form validation (if testing framework present). If not, add a small smoke test script or instructions.

Testing & verification instructions to output:

- Commands to run dev and tests (powershell-friendly)
- Short checklist of pages to manually verify (Home, Question, Ask, Login, Register, Profile, Tags)
- How to toggle theme and persist preference

Constraints:

- Do not change backend code in this pass.
- Keep changes minimal and reversible; prefer adding new helper files over rewriting large components.
- If dependencies are needed (react-hot-toast, classnames), update frontend/package.json and include install instructions.

When you finish, summarize changed files and the verification commands. If you encounter missing files or unclear behavior, describe the minimal follow-up needed (e.g., missing API endpoint, auth token shape).
