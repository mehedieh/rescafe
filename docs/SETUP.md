# REScafe Setup

## Requirements

- Node.js 20+
- Supabase project
- PostgreSQL access through the Supabase SQL editor

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Set these variables in `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=server-only-service-role-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Supabase

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL editor.
3. Confirm Realtime is enabled for `categories`, `products`, `product_images`, `orders`, `order_items`, `payments`, and `inventory`.
4. Create the `product-images` storage bucket if it was not created by the SQL script.
5. Invite or create admin users in Supabase Auth.
6. Insert a `restaurants` row, then insert matching `user_roles` rows for each admin.

## App Surfaces

- `/` marketing website
- `/order` customer ordering platform
- `/pos` touchscreen POS
- `/kitchen` kitchen display system
- `/admin/login` Supabase-ready login screen
- `/admin` Snowy CRM and admin dashboard

## Production Notes

- Move mutations into Server Actions or route handlers with Zod validation.
- Use Supabase RLS for every tenant-scoped table.
- Keep the service role key server-only.
- Store product images in Supabase Storage and persist public URLs in `product_images`.
- Use browser printing for A4, 58mm, and 80mm layouts; connect ESC/POS printers through a trusted local bridge when needed.
- Add a service worker sync queue for offline POS orders before enabling production offline mode.
