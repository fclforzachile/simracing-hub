# Notification Workflow

## Subscriptions
1) Client gets FCM device token
2) Client calls `POST /api/notifications/subscribe` with `{ token, platform }`
3) API stores token mapped to user_id

## Events
- New championship published:
  - Trigger: on championship create (organizer)
  - Audience: drivers who opted in for new-championship alerts
  - Message: title + short description
- Race reminder:
  - Trigger: scheduled job (e.g., 24h and 1h before event)
  - Audience: registered drivers
  - Message: date/time, track, car class
- Results available:
  - Trigger: organizer posts results or API ingests
  - Audience: championship participants
  - Message: link to leaderboard

## Delivery
- API uses Firebase Admin SDK to send messages to device tokens
- On success/failure, update delivery status

## Client Handling
- Foreground: show in-app banner/toast; update local state
- Background: OS-level notification opens app to deep link
- Persist: also record in `notifications` collection for history
