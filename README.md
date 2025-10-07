# SimRacing Hub

A full-stack, cross-platform application for the Sim Racing community. Users can publish championships, register as drivers, view leaderboards, and receive notifications about upcoming events.

## Tech Stack
- Mobile: React Native (Expo)
- Web Admin: Next.js (React)
- Backend: Node.js + Express (TypeScript)
- Database: Supabase (Postgres) or Firebase (Firestore)
- Auth & Notifications: Firebase Authentication + Firebase Cloud Messaging (FCM)
- Deployment: Vercel (web), Expo (mobile), Supabase/Firebase (backend hosting as needed)

## Monorepo Structure
- apps/
  - mobile/ (Expo app)
  - web-admin/ (Next.js admin panel)
- services/
  - api/ (Express + TS backend)
- packages/
  - shared/ (shared types, utils)
- docs/ (architecture, API routes, schema, notifications)

## Quick Start
1) Backend API (services/api)
- Install: `npm install`
- Dev: `npm run dev`
- Build: `npm run build`
- Start: `npm start`

2) Mobile (apps/mobile)
- Scaffold: `npx create-expo-app@latest apps/mobile`
- Dev: `cd apps/mobile && npm run start`

3) Web Admin (apps/web-admin)
- Scaffold: `npx create-next-app@latest apps/web-admin`
- Dev: `cd apps/web-admin && npm run dev`

4) Git
- If Git is not installed, install it (e.g., via winget: `winget install Git.Git`).
- Initialize repo from project root:
  - `git init`
  - `git add .`
  - `git commit -m "chore: init scaffold"`

## Environments
Create `.env` files as needed:
- Root: tooling variables
- services/api/.env: `PORT=4000`, `DATABASE_URL=...`, `FIREBASE_*` or `SUPABASE_*`

## Documentation
See docs/ for:
- architecture.md (architecture overview)
- api-routes.md (REST routes)
- schema.json (database/collections model)
- notification-workflow.md (notification flows)

