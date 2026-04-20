# Golf Subscription Platform ⛳️

A modern, premium golf subscription platform built with React (Vite), Tailwind CSS, Node.js, Express, and PostgreSQL (via Prisma).

## Features
- **Frontend**: Sleek, emotional design with glassmorphism and modern framer-motion animations.
- **Backend**: Express REST API structured for expansion.
- **Core Logic**: Maximum 5 scores per user, no duplicate dates for scores.
- **Admin Engine**: Monthly draw algorithm simulating prize pool splitting (40/35/25) and minimum 10% charity donations.

## Tech Stack
- Frontend: React 18, Vite, TailwindCSS, React-Router-DOM, Framer Motion
- Backend: Node.js, Express.js
- Database: Supabase (PostgreSQL) using Prisma ORM

## Local Setup

### 1. Backend

1. `cd backend`
2. `npm install`
3. Create a `.env` file in the `backend` directory:
   ```env
   PORT=5000
   DATABASE_URL="postgres://[db-user]:[db-password]@[db-host]:5432/postgres" // Your Supabase Postgres connection string
   JWT_SECRET="your_super_secret_jwt"
   ```
4. Push Prisma Schema to database:
   ```bash
   npx prisma db push
   ```
5. Run the dev server:
   ```bash
   npm run dev
   ```

### 2. Frontend

1. `cd frontend`
2. `npm install`
3. Run the development environment:
   ```bash
   npm run dev
   ```

## Deployment Guide

### Vercel (Frontend)
1. Push the repository to GitHub.
2. Sign into [Vercel](https://vercel.com/) and Import Project.
3. Select the `frontend` root directory.
4. Framework Preset should auto-detect Vite.
5. Deploy!

### Render / Railway (Backend)
1. In Render, select **New Web Service** and connect your GitHub repo.
2. Root Directory: `backend`
3. Build Command: `npm install && npx prisma generate`
4. Start Command: `node src/server.js`
5. Add your `.env` variables (`DATABASE_URL`, `JWT_SECRET`).
6. Deploy! Make sure your Supabase Postgres database does not pause from inactivity.
