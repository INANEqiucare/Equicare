# إنان testing checklist

## Browser and API verification completed in this workspace

- [x] `public/index.html` loads through Express and requires authentication.
- [x] Login succeeds for `admin`; a non-admin username is rejected.
- [x] The 10-second ANAN / إنان introduction exits to the application shell.
- [x] Dashboard renders structured metrics, featured horses, stall layout, upcoming schedule, alerts, announcements, activities, quick actions, and JOD totals.
- [x] Horse list renders and a horse opens at a stable profile route with photographs, medical, care, training, booking, competition, and document sections.
- [x] Races page renders event cards and one linked, timed appointment for each of the 10 horses.
- [x] Race countdowns update continuously and the API returns linked race schedules.
- [x] Authenticated API requests reject users without a valid admin session.
- [x] Payments list renders with JOD amounts.
- [x] Arabic/English direction switching updates the document direction.
- [x] Month, week, day, and list calendar controls are present and wired to the calendar renderer.
- [x] JavaScript syntax checks passed for `server.js` and `public/app.js`.

## Member portal and restock verification

- [ ] Public `/about` works without a session and displays current horse, trainer, location, and event data.
- [ ] Registration accepts a valid email, Jordanian mobile, or both; rejects duplicate contact methods and creates a restricted Member account.
- [ ] Google sign-in is hidden until all server OAuth values are configured; configured OAuth validates state, nonce, and ID token.
- [ ] A member can sign in by email or normalized Jordanian mobile and cannot read another member's booking ticket or administrator APIs.
- [ ] A member can create an appointment; conflicting horse/staff/location times are rejected and the resulting ticket contains linked appointment details.
- [ ] Restock suggestions include recent usage and open requests; manual/automatic requests do not change stock before receipt.
- [ ] Receiving a restock request adds its quantity once, records the movement, and refuses a second receipt.

## Run locally with Node/npm

```powershell
npm install
npm run check
$env:EQUICARE_ADMIN_PASSWORD = 'test-password-with-10-plus-chars'
npm start
```

Then verify:

1. `GET /api/health` returns `ok: true`.
2. Login succeeds with `admin` and the configured password; other usernames and wrong passwords return 401.
3. Without `reports.export`, report links are hidden and report requests return 403.
4. Create, edit, search, filter, archive, and reload every required entity.
5. Add a horse history record, photograph, document, event participant, competition result, and inventory movement.
6. Attempt overlapping bookings for the same horse, staff member, and location; each must be rejected.
7. Attempt overlapping stall reservations; the second reservation must be rejected.
8. Verify salary, veterinary, document, and user-management permissions with restricted roles.
9. Verify CSV encoding, PDF download, JOD currency, and report contents.
10. Test 360px mobile width, tablet width, desktop width, RTL, LTR, keyboard focus, and dialog close behavior.
11. Test member registration/login, booking/ticket ownership, Google OAuth with configured credentials, and the complete restock request-to-receipt flow.
