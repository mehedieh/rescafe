# REScafe

Premium restaurant POS, customer ordering, kitchen display, and Snowy CRM ecosystem built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and Supabase-ready architecture.

## Run Locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## App Surfaces

- `/` marketing website
- `/order` customer ordering platform
- `/pos` restaurant POS
- `/kitchen` kitchen display system
- `/admin/login` admin login
- `/admin` Snowy CRM

## Supabase

Run `supabase/schema.sql` in your Supabase SQL editor, then configure the environment variables in `.env.local`.

More detail:

- `docs/SETUP.md`
- `docs/ARCHITECTURE.md`
