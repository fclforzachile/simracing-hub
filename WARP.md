# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

Project scope
- Monorepo with these primary areas:
  - services/api: Express + TypeScript REST API
  - apps/mobile: Expo React Native app (scaffold placeholder)
  - apps/web-admin: Next.js admin app (scaffold placeholder)
  - packages/shared: Shared TypeScript types/utilities
- Core docs live under docs/: architecture.md, api-routes.md, schema.json, notification-workflow.md

Common commands
Backend API (services/api)
- Install deps: npm install (run from services/api)
- Start in dev (watch): npm run dev
- Build TypeScript: npm run build
- Start built server: npm start
- Health check route (after start): GET http://localhost:4000/health
- Environment: create services/api/.env with at minimum PORT=4000 and either DATABASE_URL plus service-specific vars for Firebase or Supabase (see README.md and docs/*)

Mobile and Web Admin
- The apps/mobile and apps/web-admin folders are scaffold placeholders. Follow README.md to scaffold if missing:
  - Mobile: npx create-expo-app@latest apps/mobile, then cd apps/mobile && npm run start
  - Web admin: npx create-next-app@latest apps/web-admin, then cd apps/web-admin && npm run dev

Linting and tests
- Lint: no linter is configured in this repo yet (no eslint/prettier config present).
- Tests: no test runner is configured for services/api. Running single tests is not applicable until a test framework is added.

High-level architecture
- Clients
  - Mobile (Expo React Native): driver experience (browse championships, register, notifications)
  - Web Admin (Next.js): organizer/admin (CRUD championships, results, leaderboards)
- API (Express + TypeScript)
  - REST endpoints for auth, users, championships, registrations, leaderboard, notifications
  - Example routes currently stubbed in services/api/src/index.ts and detailed in docs/api-routes.md
  - Health endpoint: GET /health
- Data layer
  - Backed by Supabase (Postgres) or Firebase (Firestore); see docs/schema.json for canonical entities
- Auth and roles
  - Firebase Authentication (email/password, Google, Discord via OAuth)
  - Roles: driver, organizer, admin; route protection via middleware; organizers limited to their resources; admins elevated
- Notifications
  - Firebase Cloud Messaging (FCM). Subscription flow and delivery behaviors documented in docs/notification-workflow.md
- Future integrations
  - Telemetry APIs (e.g., iRacing, Assetto Corsa), webhooks, and realtime WebSocket rooms

Key file pointers
- README.md: quick start and environment notes
- docs/architecture.md: big-picture architecture
- docs/api-routes.md: planned REST surface
- docs/schema.json: entities and relationships
- docs/notification-workflow.md: FCM subscription and delivery flow

Notes for working in services/api
- ESM project (type: module) with tsx for dev and tsc for builds
- tsconfig targets ES2020 with Bundler resolution; source in src/, emits to dist/
- Current server entrypoint: services/api/src/index.ts