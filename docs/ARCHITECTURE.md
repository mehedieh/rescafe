# REScafe Architecture

REScafe is a modular Next.js App Router application backed by Supabase Auth, PostgreSQL, Storage, and Realtime.

## Modules

- Marketing website: conversion-focused SaaS landing page.
- Customer ordering: menu browsing, cart, order type selection, loyalty points, and live product updates.
- Restaurant POS: table operations, discounts, coupons, taxes, tips, refunds, partial payments, and receipt printing.
- Kitchen Display System: realtime tickets with order number, table, type, items, notes, and status lanes. Prices are intentionally hidden.
- Snowy CRM: products, categories, orders, customers, inventory, analytics, loyalty, gallery, staff, reports, settings, and RBAC.

## Data Flow

1. Admin uploads images to Supabase Storage.
2. Product metadata and image URLs are written to PostgreSQL.
3. Supabase Realtime broadcasts changes.
4. Customer menus, POS terminals, KDS, and Snowy CRM refresh subscribed resources.
5. Orders update customer history, loyalty, inventory, analytics, and kitchen tickets.

## Security

- Supabase Auth handles identity and sessions.
- `user_roles` maps users to restaurants and roles.
- RLS policies gate restaurant-scoped data.
- Storage policies restrict writes to authenticated admins.
- Forms should use Zod validation and server-side authorization checks.
- Route handlers should rate-limit sensitive mutations.

## Offline POS Strategy

The POS should persist unsynced orders to IndexedDB with an idempotency key. When connectivity returns, a background sync process submits queued orders to a server route that validates role, totals, inventory impact, and duplicate keys before writing to Supabase.

## Printing

Browser print styles include receipt surfaces for 58mm and 80mm thermal printers plus A4 invoices. Kitchen Order Tickets omit prices. ESC/POS support should be added through a controlled local print bridge or vendor SDK where supported.
