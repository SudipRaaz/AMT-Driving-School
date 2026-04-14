# AMK Driving School — Web App

Production-ready Next.js application for **AMK Driving School** (Kilkenny, Adelaide SA): public site, booking & enquiries, CRM-style admin, PostgreSQL + Prisma, NextAuth (credentials), and Nodemailer email.

## Stack

- **Next.js 14** (App Router) · **Tailwind CSS** · **shadcn/ui**
- **PostgreSQL** · **Prisma ORM**
- **NextAuth.js** (credentials + JWT)
- **Nodemailer** (SMTP)
- **Google Maps Embed** · **reCAPTCHA v3**
- **TipTap** (admin articles)
- **Docker** + **docker-compose** for self-hosting

## Prerequisites

- Node.js 20+
- PostgreSQL 16+ (or use Docker Compose)

## Quick start (local)

1. Copy environment variables:

   ```bash
   cp .env.example .env
   ```

2. Set `DATABASE_URL` to your PostgreSQL connection string, e.g.:

   ```text
   postgresql://amk:amk@localhost:5432/amk_driving?schema=public
   ```

3. Start PostgreSQL (example with Docker):

   ```bash
   docker compose up -d db
   ```

4. Install dependencies, migrate, and seed:

   ```bash
   npm install
   npx prisma migrate deploy
   npm run db:seed
   ```

5. Generate a strong `NEXTAUTH_SECRET` (e.g. `openssl rand -base64 32`) and set `NEXTAUTH_URL=http://localhost:3000`.

6. Run the dev server:

   ```bash
   npm run dev
   ```

7. Open [http://localhost:3000](http://localhost:3000). Admin: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)  
   Default seed user: `admin@amkdriving.com.au` / `ChangeMe123!` (override with `SEED_ADMIN_PASSWORD` before seeding).

## Email (Nodemailer)

Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `ADMIN_EMAIL`. Optional `SMTP_FROM` is used as the From address. Without SMTP, forms still save to the database but emails are skipped (logged in dev).

## reCAPTCHA v3

Set `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` and `RECAPTCHA_SECRET_KEY`. In development, if keys are missing, verification is **skipped**; in production, keys are **required** for public forms.

## Google Maps

Set `GOOGLE_MAPS_API_KEY` (Maps Embed API). You can also store the key in **Admin → Settings** so it can be changed without redeploying.

## Docker (app + database)

```bash
docker compose build app
docker compose up -d
```

The app container runs `prisma migrate deploy` then `npm run start`. Ensure all required env vars are passed (see `.env.example`).

## Vercel

- Connect the repo; set environment variables from `.env.example`.
- Use a hosted PostgreSQL instance and set `DATABASE_URL`.
- Run migrations from CI or locally: `npx prisma migrate deploy`.

## Project layout

- `src/app/(site)/` — Public pages and marketing layout
- `src/app/admin/` — Protected admin dashboard
- `src/app/api/` — API routes (auth, bookings, enquiries, reviews, exports)
- `prisma/` — Schema, migrations, seed
- `docker-compose.yml` / `Dockerfile` — Self-hosting

## Security

- Change the default admin password immediately after first login.
- Keep `NEXTAUTH_SECRET` private and rotate if compromised.
- Restrict `/admin` routes (middleware + NextAuth).

## Licence

Proprietary — AMK Driving School. Adapt for your own business only with permission.
