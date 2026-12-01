# Focusboard — MERN Stack Task Manager

A full-stack task management app built with **MongoDB, Express, React (Vite) and Node.js**, with JWT authentication and a kanban-style dashboard. Built as a college project demo.

## Features

- **JWT authentication** — register/login, passwords hashed with bcrypt, protected API routes
- **Full task CRUD** — create, edit, delete, and move tasks across To Do / In Progress / Done
- **Per-user data isolation** — every task is scoped to the logged-in user
- **Live stats** — task counts by status + a completion-rate donut chart (Recharts)
- **Dark, modern UI** — Tailwind CSS, custom color system, Lucide icons, responsive down to mobile
- **Centralized error handling** on the backend (no repeated try/catch in controllers)

## Tech stack

| Layer    | Tech |
|----------|------|
| Frontend | React 18, Vite, React Router, Tailwind CSS, Recharts, Axios, Lucide icons |
| Backend  | Node.js, Express, Mongoose |
| Database | MongoDB |
| Auth     | JSON Web Tokens (JWT) + bcryptjs |

## Project structure

```
task-manager-mern/
├── backend/
│   ├── config/db.js            # MongoDB connection
│   ├── models/                 # User.js, Task.js (Mongoose schemas)
│   ├── controllers/            # authController.js, taskController.js
│   ├── middleware/              # authMiddleware.js (JWT verify), errorMiddleware.js
│   ├── routes/                 # authRoutes.js, taskRoutes.js
│   ├── server.js               # app entry point
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── api/axios.js        # axios instance + JWT interceptor
    │   ├── context/AuthContext.jsx
    │   ├── components/         # Navbar, TaskCard, TaskModal, StatCard, PrivateRoute
    │   ├── pages/               # Login, Register, Dashboard
    │   ├── App.jsx
    │   └── main.jsx
    └── .env.example
```

## Setup

### Prerequisites
- Node.js 18+
- A MongoDB database — either [MongoDB Community Server](https://www.mongodb.com/try/download/community) running locally, or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and set:
- `MONGO_URI` — your local or Atlas connection string
- `JWT_SECRET` — any long random string (e.g. generate one with `openssl rand -base64 32`)

Run it:
```bash
npm run dev
```
The API starts on `http://localhost:5000`. Check it's alive at `http://localhost:5000/api/health`.

### 2. Frontend

In a new terminal:
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
The app opens on `http://localhost:5173`.

### 3. Use it
Open the app, click **Create one** to register an account, then start adding tasks.

## API reference

All `/api/tasks` routes require an `Authorization: Bearer <token>` header.

| Method | Endpoint            | Description                 |
|--------|----------------------|------------------------------|
| POST   | /api/auth/register    | Create an account            |
| POST   | /api/auth/login       | Log in, returns a JWT        |
| GET    | /api/auth/me          | Get current user profile     |
| GET    | /api/tasks             | List the user's tasks (optional `?status=todo`) |
| GET    | /api/tasks/stats       | Task counts grouped by status |
| POST   | /api/tasks             | Create a task                |
| PUT    | /api/tasks/:id         | Update a task                 |
| DELETE | /api/tasks/:id         | Delete a task                 |

## Notes for your presentation

- Explain the auth flow: password is hashed with bcrypt before saving (`User.js` pre-save hook), login returns a signed JWT, and `authMiddleware.js` verifies that token on every protected request.
- Explain data ownership: every `Task` document stores a `user` reference, and the controller checks `task.user.toString() === req.user._id.toString()` before allowing an update/delete — so one user can never touch another user's tasks.
- Point out the separation of concerns: routes → controllers → models, and a single centralized `errorHandler` middleware instead of try/catch in every controller.
- On the frontend, mention the Axios interceptor that automatically attaches the JWT and logs the user out if a request comes back 401.

## Possible extensions (good talking points for viva/Q&A)

- Add task search/filtering by priority or due date
- Add pagination for large task lists
- Add email verification or password reset flow
- Deploy: backend to Render/Railway, frontend to Vercel/Netlify, DB on MongoDB Atlas
