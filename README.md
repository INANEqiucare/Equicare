# INAN · EquiCare

INAN · EquiCare is a bilingual horse stable and equestrian club management system. It contains an Express backend, a responsive Arabic/English frontend, relational data rules, role-based permissions, live race schedules, scheduling conflict checks, reports, and audit history.

## Source of truth

The root `EquiCare_All_Requirements.txt` supplied with the project is empty (0 bytes). The complete requirements copy used for this implementation is `C:\Users\jhada\Downloads\EquiCare_All_Requirements (1).txt`; it was read in full before the implementation work. The eight required entities and their original fields remain unchanged:

- **Horse:** `Horse_ID`, `Name`, `Birth_Date`, `Breed`, `Gender`
- **Member:** `Member_ID`, `Name`, `Gender`, `Phone`, `Join_Date`, `Membership_Type`
- **Staff:** `Staff_ID`, `Name`, `Phone`, `Job_Title`, `Salary`, `Hire_Date`, `Shift`
- **Stall:** `Stall_ID`, `Status`, `Size`
- **Event:** `Event_ID`, `Event_Name`, `Event_Type`, `Event_Date`, `Location`, `Payment`
- **Inventory:** `Item_Name`, `Category`, `Quantity_In_Stock`, `Reorder_Level`
- **Booking:** `Booking_ID`, `Booking_Type`, `Booking_DateTime`, `Booking_Status`
- **Location:** `Location_ID`, `Zone_Name`, `Address`, `Website`

Supporting columns and tables add history, access control, scheduling, competition, documents, payments, and auditability without renaming or removing the required fields.

## Visual identity

- Forest Green: `#1B3A2E`
- Gold: `#C9A96B`
- Ivory: `#F2E9DA`
- Dark Brown: `#4A3528`

The interface is responsive, RTL/LTR aware, and uses a premium equestrian visual system. The first visit includes a 10-second branded presentation for **إنان / INAN**.

## Current architecture

```text
Browser (public/index.html, app.js, style.css)
        |
        | JSON over same-origin HTTP
        v
Express API (server.js)
        |
        +-- SQLite runtime database (better-sqlite3)
        +-- secure scrypt password hashes
        +-- sessions, roles, permissions, audit log
        +-- conflict-aware bookings and calendar entries

PostgreSQL production target: prisma/schema.prisma
```

The existing project is kept operational on SQLite so it can run with the supplied dependency set. The PostgreSQL/Prisma target schema is included for the production migration path and documents the complete relational model. See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) and [docs/DATABASE_SCHEMA.md](./docs/DATABASE_SCHEMA.md).

## Included modules

- Dashboard with horse/member/staff/stall/event/booking metrics, low-stock alerts, upcoming schedule, featured horses, stall layout, activities, announcements, and JOD payment totals.
- Horse profiles with permanent URLs, photographs, medical records, care history, training history, bookings, competition participation, and authorized documents.
- CRUD, validation, search, status filters, and safe archive behavior for Horses, Members, Staff, Stalls, Events, Inventory, Bookings, Locations, Payments, Announcements, and Calendar entries.
- Event registrations, competition results, inventory movement history, member activity, stall reservations, booking history, and audit logging.
- Central calendar with month, week, day, and list views for events, races, competitions, lessons, training, veterinary bookings, cleaning schedules, and registration deadlines.
- Login, logout, secure password hashing, sessions, role/permission management, protected API routes, and sensitive salary/medical/document access controls.
- Public club profiles and member accounts with email/Jordanian-phone sign-in, optional Google OAuth, service booking, and printable booking tickets.
- Signed-in members can browse published club information and read-only horse, staff, stall, event, race, and location pages. Their account pages show only their own appointments and registrations; inventory, stock alerts, service-rate editing, and the all-bookings register remain restricted.
- Member services are separated into horse/trainer bookings, the Youth Academy, event registration, race entries, monthly boarding, and venue rentals. Each request shows the current fee; the administrator can edit the suggested JOD service rates. Payments are recorded as pending and are not charged online.
- Members may enter only horses linked to their account in races. Registrations enforce event status, deadlines, capacity, duplicate-entry checks, and horse health/readiness.
- Manual and demand-based automatic restock requests. Inventory quantities change only when an administrator marks a delivery as received.
- CSV and PDF exports for the summary and module reports. JOD is the default currency.
- Global search and Arabic RTL / English LTR switching.

## Run the application

### Requirements

- Node.js 18 or newer
- npm 9 or newer

### Install and start

```powershell
npm install
$env:EQUICARE_ADMIN_PASSWORD = 'use-a-long-password-here'
npm start
```

Open `http://localhost:3000`. Visitors can browse `/about`, members can create an account or sign in with email/Jordanian mobile and password, and the administrator signs in with username `admin` and the configured password. The first start creates `equicare.db`, security tables, and initial structured records when the database is empty.

### Deploy a public link

The repository includes a Render Blueprint (`render.yaml`) for a public Node.js deployment:

1. Open [Render](https://render.com) and sign in.
2. Choose **New > Blueprint**.
3. Connect `INANEqiucare/Equicare` and apply `render.yaml`.
4. Use the generated HTTPS URL from the Render service dashboard.

The free tier uses ephemeral storage. Data can be lost when the service restarts or redeploys. For permanent production data, add a Render disk and set `EQUICARE_DB` to a file inside its mounted path.

### Configuration

Copy `.env.example` values into the environment when needed:

| Variable | Purpose | Default |
| --- | --- | --- |
| `PORT` | HTTP port | `3000` |
| `EQUICARE_DB` | SQLite database file | `./equicare.db` |
| `EQUICARE_ADMIN_PASSWORD` | Admin password; required when creating the first admin, and rotated when supplied | Not set |
| `NODE_ENV` | Enables secure cookies in production | unset |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID | Not set |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret | Not set |
| `GOOGLE_REDIRECT_URI` | OAuth callback URL registered with Google | Not set |

The `admin` account remains the only administrator; registered members receive a separate, restricted role. Google sign-in is enabled only when all three OAuth variables are configured. Register the exact redirect URI with Google, keep the client secret in the server environment (never source code), use HTTPS in production, and replace sample records with authorized organizational records. Without the password variable, an existing admin password hash is preserved.

### Member browsing, bookings, and inventory restock

Members can book riding lessons or individual training on an Inan horse at **Horse & training bookings** (`/my-bookings`), request monthly training for their own horse, enroll in the EquiCare Youth Academy (ages 12–18; guardian contact is required for applicants under 18), and request monthly boarding. Separate pages handle event registration, race entries, and hourly/full-day venue rentals. Initial JOD fees are seeded as estimates and can be changed by an administrator under **Service rates**. The system creates a pending payment record but does not process an online charge. Members can only view their own requests, registrations, and tickets; the full booking register remains at `/bookings`.

Event and race entries are limited to upcoming scheduled events. Race entries require an owned, healthy, race-ready horse. Registration tickets show the event, venue, participant, and pending fee. Future bookings and registrations can be cancelled online; pending fees are cancelled with them. Venue requests are checked against event and booking conflicts.

Administrators can open **Restock** from the navigation. Suggested quantities use recent 30-day inventory usage, reorder thresholds, and a 14-day coverage target. Automatic restock creates requests; stock is updated only after the delivery is marked received. Received requests disappear from the open follow-up list.

### Live race schedules

The Races page shows each horse's scheduled start, event, venue, readiness, and a live countdown. Schedule rows are linked to horses and race events in SQLite. Race status/countdowns update continuously; page data refreshes from the server every 30 seconds. Open the site through the Express server to sign in and use live database data.

## Validation and documentation

```powershell
npm run check
```

- [Architecture and implementation plan](./docs/ARCHITECTURE.md)
- [Relational database schema and relationships](./docs/DATABASE_SCHEMA.md)
- [API reference](./docs/API.md)
- [Testing checklist](./docs/TESTING_CHECKLIST.md)
- [PostgreSQL Prisma schema](./prisma/schema.prisma)

## Data policy

The initial records are structured sample records and do not represent official organizational information. No organization name, address, phone number, website, or official competition result is invented. Replace the sample records with authorized records before production use.
