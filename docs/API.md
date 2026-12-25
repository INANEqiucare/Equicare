# INAN · EquiCare API reference

Protected endpoints require the session cookie created by an approved sign-in flow. The `admin` username remains the sole administrator; self-registered and Google-authenticated accounts receive the restricted `Member` role. Direct-file and preview authentication are disabled.

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/auth/config` | Report whether Google sign-in is configured |
| `POST` | `/api/auth/register` | Create a member account using email, Jordanian mobile, or both |
| `POST` | `/api/auth/login` | Validate admin username or member email/mobile and password |
| `GET` | `/api/auth/google` | Start Google OAuth when configured |
| `GET` | `/api/auth/google/callback` | Validate OAuth state and ID token, then start a member session |
| `POST` | `/api/auth/preview` | Disabled; returns 404 |
| `GET` | `/api/auth/me` | Return the current safe user object |
| `POST` | `/api/auth/logout` | Revoke the current session |
| `POST` | `/api/auth/password-reset/request` | Record a generic reset request without exposing account existence |

## Core resources

`GET /api/races` returns competition cards and `horse_schedules`, with a linked horse, event, venue, start time, and computed live status for each appointment.

For each route below, `GET` lists, `POST` creates, `PUT /:id` updates, and `DELETE /:id` archives or deletes according to the resource policy. Members receive read-only access to club browsing resources, but not member directories, inventory, service-rate editing, payment records, or the all-bookings register. Administrative resource reads and writes remain permission-protected:

`/api/horses`, `/api/members`, `/api/staff`, `/api/stalls`, `/api/events`, `/api/inventory`, `/api/bookings`, `/api/locations`, `/api/payments`, `/api/announcements`, `/api/calendar-entries`, `/api/service-rates`

List endpoints accept `?q=` for server-side text filtering. The UI adds status filtering and permission-aware actions.

## Profiles and operations

| Endpoint | Purpose |
| --- | --- |
| `GET /api/dashboard` | Role-filtered workspace dashboard; only administrators receive low-stock alerts, and members receive no payment, stock, audit, or other members' booking data |
| `GET /api/search?q=` | Permission-filtered search; member results exclude member contact records |
| `GET /api/calendar?view=&start=&end=` | Events and calendar entries; members see only their own bookings |
| `GET /api/horses/:id/profile` | Horse details and authorized history |
| `GET /api/members/:id/profile` | Member bookings, payments, registrations, and activities |
| `GET /api/staff/:id/profile` | Staff details and assigned bookings |
| `GET /api/events/:id/profile` | Event details; participant and payment details are restricted to administrators |
| `GET /api/locations/:id/profile` | Location events, stalls, and permission-filtered bookings |
| `GET /api/public/stable` | Public horse, trainer, location, and upcoming event profiles |
| `GET /api/my/bookings/options` | Active Inan horses, trainers, available boarding barns, rental locations, and current service rates |
| `GET/POST /api/my/bookings` | List a member's own requests or create a conflict-checked horse/trainer/academy/boarding request with a pending JOD payment record |
| `GET /api/my/bookings/:id/ticket` | Read the full booking/request ticket (member-owned records only, except administrators) |
| `POST /api/my/bookings/:id/cancel` | Cancel an owned future booking and its pending payment |
| `GET /api/my/event-bookings/options?kind=event\|race` | Upcoming events/races, fees, capacity, and the member's eligible horses |
| `GET/POST /api/my/event-bookings?kind=event\|race` | List or create the member's event/race registration; race entries require an owned race-ready horse |
| `GET /api/my/event-bookings/:id/ticket` | Read a member-owned event or race ticket |
| `POST /api/my/event-bookings/:id/cancel` | Cancel an owned future registration and its pending fee |
| `GET /api/my/venue-bookings` | List a member's own training/race venue requests |
| `POST /api/my/venue-bookings` | Request an hourly training venue or full-day race venue after event/booking conflict checks |
| `/api/service-rates` | Administrator-only suggested service fees; defaults are seeded once and can be edited |
| `GET /source/:file` and `GET /api/source/:file` | Admin-only full project source and live SQLite schema (`html`, `css`, `javascript`, `node`, or `sql`) |
| `GET/POST /api/horses/:horseId/documents` | Authorized horse documents |
| `GET/POST /api/inventory/:id/transactions` | Inventory movement history and stock updates |
| `GET /api/inventory/reorder-plan` | Administrator-only usage, outstanding requests, and suggested quantities |
| `POST /api/inventory/restock-requests` | Create a manual restock request |
| `POST /api/inventory/restock-requests/automatic` | Create demand-based requests for suggested quantities |
| `POST /api/inventory/restock-requests/:id/receive` | Mark an open request received and update stock exactly once |
| `GET/POST/DELETE /api/events/:eventId/participants` | Event registration management |
| `POST /api/events/:eventId/results` | Competition result entry with official verification flag |
| `GET/POST /api/stalls/:stallId/reservations` | Time-bound stall reservations with overlap protection |

## Reports

- `GET /api/reports/summary.csv`
- `GET /api/reports/summary.pdf`
- `GET /api/reports/:report.csv` where `report` is `horses`, `members`, `staff`, `occupancy`, `events`, `bookings`, `inventory`, or `payments`.
- `GET /api/reports/:report.pdf` for the same report names.
