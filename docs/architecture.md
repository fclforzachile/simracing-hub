# Architecture Overview

## Goals
- Cross-platform experience (Android, iOS, Web)
- Modular monorepo with shared types
- Scalable backend ready for realtime features and external telemetry integrations

## High-Level Diagram
- Clients:
  - Mobile (Expo RN): Driver experience, browsing championships, registering, receiving notifications
  - Web Admin (Next.js): Organizer/Admin operations (CRUD championships, results, leaderboards)
- API (Express + TS): REST endpoints for users, championships, registrations, results, notifications
- Database: Supabase (Postgres) or Firebase (Firestore)
- Auth: Firebase Authentication (Email/Password, Google, Discord via OAuth)
- Notifications: Firebase Cloud Messaging (FCM)

## Suggested Modules
- services/api: REST API with Express, JWT session management via Firebase Admin, integration with DB
- apps/mobile: Expo app consuming API and FCM
- apps/web-admin: Next.js admin panel
- packages/shared: TypeScript types, validation schemas (Zod), utilities

## Security & Roles
- Roles: driver, organizer, admin
- Route protection via middleware
- Data-level authorization: organizers can manage only their championships; admins have elevated permissions

## Future Integrations
- Telemetry APIs (iRacing, Assetto Corsa) for automated results
- Webhooks for race session updates
- Real-time rooms via WebSockets for live timing
