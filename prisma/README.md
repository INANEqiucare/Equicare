# Prisma/PostgreSQL migration path

`schema.prisma` is the complete PostgreSQL relational target for EquiCare. The running repository currently uses SQLite through `server.js` so the existing application remains launchable with its original dependencies.

On a machine with Node/npm and PostgreSQL:

```powershell
npm install prisma @prisma/client
npx prisma format
npx prisma migrate dev --name init
npx prisma generate
```

Set `DATABASE_URL` from `.env.example` before running the migration. Do not point production at the demo database without reviewing and replacing the clearly labelled `DEMO` records.
