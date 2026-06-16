# AKAI STREAM

A premium cyberpunk anime streaming platform built as a monorepo with a Next.js 15 frontend and a NestJS backend.

## Architecture

- `apps/frontend`: Next.js 15 App Router, Tailwind CSS, Framer Motion, GSAP, Three.js
- `apps/backend`: NestJS, Prisma, PostgreSQL, Redis, BullMQ, JWT, RBAC

## Run locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start frontend:
   ```bash
   npm run dev:frontend
   ```

3. Start backend:
   ```bash
   npm run dev:backend
   ```

## Deployment

Vercel is configured to route `/api/*` requests to the backend serverless handler and all other traffic to the frontend.
