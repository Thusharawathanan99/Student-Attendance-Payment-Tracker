# Student Attendance & Payment Tracker (MERN)

A simple MERN project for managing student profiles, daily attendance, and monthly payments, with an admin login and dashboard analytics.

## Tech Stack

- Frontend: React (Vite), Tailwind CSS, Axios, React Router, Chart.js
- Backend: Node.js, Express, MongoDB (Mongoose)
- Auth: JWT (admin login)

## Folder Structure

- `backend/` — Express API + Mongoose models
- `frontend/` — React (Vite) app

## Prerequisites

- Node.js (LTS recommended)
- MongoDB running locally (or MongoDB Atlas)

## Installation

1) Install dependencies (root):

`npm install`

2) Configure backend env:

- Copy `backend/.env.example` → `backend/.env`
- For local MongoDB, set:
  - `MONGO_URI=mongodb://localhost:27017`
- Set a strong JWT secret:
  - `JWT_SECRET=change_this_to_a_long_random_secret`

## Run (Development)

Start backend + frontend together:

`npm run dev`

URLs:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`
- Health: `http://localhost:5000/api/health`

Default admin (auto-seeded when MongoDB is connected):

- Username: `admin`
- Password: `admin123`

You can also run them separately:

- Backend only: `npm run dev:backend`
- Frontend only: `npm run dev:frontend`

## Build (Production)

Build frontend:

`npm run build`

Preview frontend build:

`npm run preview`

## API Endpoints (Main)

- `POST /api/auth/login`
- `POST /api/students`
- `GET /api/students`
- `PUT /api/students/:id`
- `DELETE /api/students/:id`
- `POST /api/attendance`
- `GET /api/attendance/:studentId`
- `POST /api/payments`
- `GET /api/payments/:studentId`

## Notes

- `.env` files are ignored by git via `.gitignore`.
- If `MONGO_URI` is missing, the backend still starts, but DB features won’t work.
- Windows note: if your project folder name contains `&` (like `Student Attendance & Payment Tracker`), `npm run <script>` can fail under the default `cmd.exe` runner. Fix by renaming the folder (recommended) or running `npm config set script-shell powershell.exe`.
