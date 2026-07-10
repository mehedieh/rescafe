create extension if not exists "pgcrypto";

create type app_role as enum ('owner', 'admin', 'manager', 'cashier', 'kitchen');
create type order_type as enum ('dine-in', 'takeaway', 'delivery');
create type order_status as enum ('new', 'accepted', 'preparing', 'ready', 'completed', 'cancelled');
create type payment_method as enum ('cash', 'card', 'mobile-banking', 'partial');

create table restaurants (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  business_email text,
  phone text,
  address text,
  logo_url text,
  vat_rate numeric(6,4) not null default 0.07,
  service_charge_rate numeric(6,4) not null default 0,
  created_at timestamptz not null default now()
);

create table user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  restaurant_id uuid not null references restaurants(id) on delete cascade,
  role app_role not null,
  unique (user_id, restaurant_id)
);

create table categories (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references restaurants(id) on delete cascade,
  name text not null,
  image_url text,
  sort_order integer not null default 0,
  archived_at timestamptz,
  created_at timestamptz not null default now()
);

create table products (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references restaurants(id) on delete cascade,
  category_id uuid references categories(id) on delete set null,
  name text not null,
  description text not null default '',
  price numeric(12,2) not null check (price >= 0),
  discount_price numeric(12,2) check (discount_price is null or discount_price >= 0),
  thumbnail_url text,
  available boolean not null default true,
  featured boolean not null default false,
  sku text not null,
  ingredients text[] not null default '{}',
  allergens text[] not null default '{}',
  calories integer not null default 0,
  preparation_time integer not null default 0,
  tags text[] not null default '{}',
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (restaurant_id, sku)
);

create table product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  storage_path text not null,
  public_url text not null,
  alt text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table customers (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references restaurants(id) on delete cascade,
  name text not null,
  email text,
  phone text,
  loyalty_points integer not null default 0,
  created_at timestamptz not null default now()
);

create table dining_tables (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references restaurants(id) on delete cascade,
  label text not null,
  seats integer not null default 2,
  status text not null default 'available',
  unique (restaurant_id, label)
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references restaurants(id) on delete cascade,
  customer_id uuid references customers(id) on delete set null,
  table_id uuid references dining_tables(id) on delete set null,
  order_number text not null,
  type order_type not null,
  status order_status not null default 'new',
  subtotal numeric(12,2) not null default 0,
  discount numeric(12,2) not null default 0,
  vat numeric(12,2) not null default 0,
  service_charge numeric(12,2) not null default 0,
  tip numeric(12,2) not null default 0,
  notes text,
  cashier_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (restaurant_id, order_number)
);

create table order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  product_id uuid references products(id) on delete set null,
  name text not null,
  quantity integer not null check (quantity > 0),
  unit_price numeric(12,2) not null,
  notes text,
  created_at timestamptz not null default now()
);

create table payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  method payment_method not null,
  amount numeric(12,2) not null check (amount >= 0),
  reference text,
  refunded_at timestamptz,
  created_at timestamptz not null default now()
);

create table inventory (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references restaurants(id) on delete cascade,
  item_name text not null,
  sku text,
  quantity numeric(12,2) not null default 0,
  unit text not null default 'unit',
  reorder_level numeric(12,2) not null default 0,
  updated_at timestamptz not null default now()
);

create table reservations (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references restaurants(id) on delete cascade,
  customer_id uuid references customers(id) on delete set null,
  table_id uuid references dining_tables(id) on delete set null,
  starts_at timestamptz not null,
  party_size integer not null,
  notes text,
  created_at timestamptz not null default now()
);

create table restaurant_settings (
  restaurant_id uuid primary key references restaurants(id) on delete cascade,
  currency text not null default 'USD',
  receipt_message text not null default 'Thank you for visiting REScafe.',
  auto_print_receipts boolean not null default false,
  auto_print_kot boolean not null default true,
  updated_at timestamptz not null default now()
);

create or replace function has_restaurant_role(target_restaurant uuid, allowed app_role[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from user_roles
    where user_id = auth.uid()
      and restaurant_id = target_restaurant
      and role = any(allowed)
  );
$$;

alter table restaurants enable row level security;
alter table user_roles enable row level security;
alter table categories enable row level security;
alter table products enable row level security;
alter table product_images enable row level security;
alter table customers enable row level security;
alter table dining_tables enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table payments enable row level security;
alter table inventory enable row level security;
alter table reservations enable row level security;
alter table restaurant_settings enable row level security;

create policy "staff can read their restaurant"
on restaurants for select
using (has_restaurant_role(id, array['owner','admin','manager','cashier','kitchen']::app_role[]));

create policy "owners manage roles"
on user_roles for all
using (has_restaurant_role(restaurant_id, array['owner','admin']::app_role[]))
with check (has_restaurant_role(restaurant_id, array['owner','admin']::app_role[]));

create policy "staff read categories"
on categories for select
using (archived_at is null and has_restaurant_role(restaurant_id, array['owner','admin','manager','cashier','kitchen']::app_role[]));

create policy "admins manage categories"
on categories for all
using (has_restaurant_role(restaurant_id, array['owner','admin','manager']::app_role[]))
with check (has_restaurant_role(restaurant_id, array['owner','admin','manager']::app_role[]));

create policy "staff read products"
on products for select
using (archived_at is null and has_restaurant_role(restaurant_id, array['owner','admin','manager','cashier','kitchen']::app_role[]));

create policy "admins manage products"
on products for all
using (has_restaurant_role(restaurant_id, array['owner','admin','manager']::app_role[]))
with check (has_restaurant_role(restaurant_id, array['owner','admin','manager']::app_role[]));

create policy "staff manage orders"
on orders for all
using (has_restaurant_role(restaurant_id, array['owner','admin','manager','cashier','kitchen']::app_role[]))
with check (has_restaurant_role(restaurant_id, array['owner','admin','manager','cashier','kitchen']::app_role[]));

create policy "staff manage customers"
on customers for all
using (has_restaurant_role(restaurant_id, array['owner','admin','manager','cashier']::app_role[]))
with check (has_restaurant_role(restaurant_id, array['owner','admin','manager','cashier']::app_role[]));

create policy "staff manage operational tables"
on dining_tables for all
using (has_restaurant_role(restaurant_id, array['owner','admin','manager','cashier']::app_role[]))
with check (has_restaurant_role(restaurant_id, array['owner','admin','manager','cashier']::app_role[]));

create policy "admins manage inventory and settings"
on inventory for all
using (has_restaurant_role(restaurant_id, array['owner','admin','manager']::app_role[]))
with check (has_restaurant_role(restaurant_id, array['owner','admin','manager']::app_role[]));

alter publication supabase_realtime add table categories;
alter publication supabase_realtime add table products;
alter publication supabase_realtime add table product_images;
alter publication supabase_realtime add table orders;
alter publication supabase_realtime add table order_items;
alter publication supabase_realtime add table payments;
alter publication supabase_realtime add table inventory;

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

create policy "admins upload product images"
on storage.objects for insert
with check (
  bucket_id = 'product-images'
  and auth.role() = 'authenticated'
);

create policy "public read product images"
on storage.objects for select
using (bucket_id = 'product-images');
