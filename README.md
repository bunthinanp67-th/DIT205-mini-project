# Next.js Full-Stack App Router (Tailwind) — Example Project

This project uses:
- Next.js (App Router)
- Prisma (MySQL/Postgres)
- NextAuth (Credentials + Prisma adapter)
- Tailwind CSS

## Quickstart (local)

1. Install
   ```
   npm install
   ```

2. Configure `.env` (see `.env.example`)
   ```
   DATABASE_URL="mysql://USER:PASS@localhost:3306/dit205bymo"
   NEXTAUTH_SECRET="replace_with_random_secret"
   NEXTAUTH_URL="http://localhost:3000"
   ```

3. Run Prisma migrate / generate and seed:
   ```
   npx prisma migrate dev --name init
   npx prisma generate
   node prisma/seed.js
   ```

4. Run dev server:
   ```
   npm run dev
   ```

## Deployment suggestions
- Vercel + PlanetScale: use PlanetScale for MySQL and follow PlanetScale's recommended workflow (deploy using `prisma db push` or use PlanetScale recommended steps).
- Vercel + Supabase: switch Prisma provider to `postgresql` and set `DATABASE_URL` to Supabase's connection string.

For step-by-step deploy to Vercel + PlanetScale or Supabase, see the bottom of this README.
