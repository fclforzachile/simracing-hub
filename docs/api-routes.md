# API Routes (REST)

Base URL: `/api`

## Auth
- POST `/auth/register` — email/password registration
- POST `/auth/login` — email/password login
- GET `/auth/providers` — OAuth providers (Google, Discord)
- GET `/auth/me` — current user profile (requires auth)

## Users
- GET `/users/:id`
- PATCH `/users/:id` — update profile (avatar, stats)

## Championships
- GET `/championships` — list/filter
- POST `/championships` — create (organizer)
- GET `/championships/:id` — fetch details
- PATCH `/championships/:id` — update (organizer)
- DELETE `/championships/:id` — delete (organizer)
- POST `/championships/:id/results` — upload results (manual/API)

## Registrations
- POST `/championships/:id/register` — driver registration
- POST `/championships/:id/waitlist` — join waiting list
- GET `/championships/:id/registrations`
- PATCH `/registrations/:id` — confirm/cancel

## Leaderboard
- GET `/championships/:id/leaderboard` — standings (overall/team/class)

## Notifications
- POST `/notifications/subscribe` — save device token
- GET `/notifications` — list user notifications
- PATCH `/notifications/:id/read` — mark as read
