# إنان technical architecture

## Stack

| Layer | Current implementation | Production direction |
| --- | --- | --- |
| UI | Semantic HTML, CSS custom properties, vanilla JavaScript | Keep the accessible component style or move to React only as a separate migration |
| API | Node.js 18+, Express 4 | Express service with request validation and structured logging |
| Runtime database | SQLite via `better-sqlite3` | PostgreSQL using the included Prisma schema |
| Authentication | HttpOnly session cookie, `scrypt` password hashing | HTTPS, secure cookies, secret rotation, rate limiting, email reset provider |
| Authorization | Role-to-permission matrix checked on every protected API route | Keep least-privilege policy and add organization-level scoping if required |
| Exports | CSV and dependency-free PDF summary/module reports | Add a branded multi-page renderer when formal report layouts are required |

## Request flow

1. The browser loads the responsive shell from `public/`.
2. `public/app.js` calls same-origin `/api/*` endpoints and renders dashboard, tables, profiles, forms, and calendar views.
3. `server.js` validates the request, checks the session and permission, writes an audit record, and executes a parameterized SQLite query.
4. Booking and calendar writes run overlap checks against horse, staff, location, and stall resources.
5. The API returns JSON; the UI updates the relevant cache and view.

## Security boundaries

- Passwords are stored as salted `scrypt` hashes; plaintext passwords are never returned.
- Session tokens are stored server-side and sent with `HttpOnly` cookies.
- Administrative routes require `users.manage`.
- Salary is withheld unless `staff.salary.read` is present.
- Medical records and horse documents have separate permissions.
- Inputs are allow-listed by entity metadata, validated, and passed to parameterized SQL statements.
- Destructive entity deletes use archive timestamps for operational records where the schema supports it.
- Audit entries capture create, update, archive, delete, permission, and export operations.

## Phase plan

1. **Requirements and architecture:** completed; source copies were inspected and the exact eight entities were preserved.
2. **Database design:** completed in the SQLite runtime schema and [prisma/schema.prisma](../prisma/schema.prisma).
3. **Design system/navigation:** completed with the Anan palette, responsive shell, bilingual direction switching, intro presentation, sidebar, dashboard, forms, tables, page links, and footer.
4. **Authentication/RBAC:** completed in the current runtime; production deployment still requires HTTPS and environment secrets.
5. **Management modules:** completed for the eight entities plus payments and announcements, including CRUD, search, filters, validation, and profiles.
6. **Calendar/bookings:** completed with four views, resource conflict checks, calendar entries, booking history, and stall reservations.
7. **Dashboard/reports:** completed with analytics, alerts, announcements, activities, JOD payment summary, CSV reports, and PDF summary.
8. **Testing:** browser/static checks completed in this workspace; run the commands in [docs/TESTING_CHECKLIST.md](./TESTING_CHECKLIST.md) on a machine with Node/npm for backend execution.
9. **Deployment:** README and environment template are ready; PostgreSQL cutover and infrastructure hardening remain deployment tasks rather than hidden assumptions.
