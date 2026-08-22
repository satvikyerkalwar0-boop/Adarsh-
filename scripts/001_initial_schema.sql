-- =========================================================
-- Adharsh Jewellers - Initial schema (Phase 1)
--
-- This file documents the database structure so it is
-- reproducible. It has already been applied to Supabase.
-- It is compatible with:
--   - lib/types.ts        (Category / Product / ProductImage / Enquiry)
--   - lib/queries.ts      (public catalogue + site_content reads)
--   - app/api/enquiries/route.ts (enquiry insert via service role)
--
-- Tables: categories, products, product_images, enquiries, site_content
-- Safe to re-run: uses IF NOT EXISTS / DROP POLICY IF EXISTS.
-- =========================================================

-- ---------- categories ----------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ---------- products ----------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  product_code text not null unique,
  name text not null,
  category_id uuid references public.categories(id) on delete set null,
  price numeric(12,2),
  description text,
  availability text not null default 'available'
    check (availability in ('available', 'sold', 'made_to_order')),
  is_hidden boolean not null default false,
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists products_category_id_idx on public.products (category_id);
create index if not exists products_visible_idx on public.products (is_hidden, sort_order);
create index if not exists products_featured_idx on public.products (is_featured) where is_featured = true;

-- ---------- product_images ----------
create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  url text not null,
  alt text,
  is_primary boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists product_images_product_id_idx on public.product_images (product_id);

-- ---------- enquiries ----------
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.products(id) on delete set null,
  product_name_snapshot text,
  product_code_snapshot text,
  full_name text not null,
  phone text not null,
  email text,
  preferred_date date,
  preferred_time text,
  message text,
  status text not null default 'new'
    check (status in ('new', 'contacted', 'visit_scheduled', 'completed', 'closed')),
  created_at timestamptz not null default now()
);

create index if not exists enquiries_status_idx on public.enquiries (status, created_at desc);
create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);

-- ---------- site_content ----------
create table if not exists public.site_content (
  key text primary key,
  value text not null default '',
  updated_at timestamptz not null default now()
);

-- =========================================================
-- Row Level Security
-- Public (anon key) may READ published catalogue + site content.
-- Enquiries are inserted by the API via the service-role client
-- (which bypasses RLS), so no public policy is granted on it.
-- All writes/admin operations use the service-role key.
-- =========================================================

alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.enquiries enable row level security;
alter table public.site_content enable row level security;

-- categories: everyone can read
drop policy if exists "categories_public_read" on public.categories;
create policy "categories_public_read"
  on public.categories for select
  to anon, authenticated
  using (true);

-- products: only non-hidden products are publicly readable
drop policy if exists "products_public_read" on public.products;
create policy "products_public_read"
  on public.products for select
  to anon, authenticated
  using (is_hidden = false);

-- product_images: readable only when their parent product is visible
drop policy if exists "product_images_public_read" on public.product_images;
create policy "product_images_public_read"
  on public.product_images for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.products p
      where p.id = product_images.product_id
        and p.is_hidden = false
    )
  );

-- site_content: everyone can read
drop policy if exists "site_content_public_read" on public.site_content;
create policy "site_content_public_read"
  on public.site_content for select
  to anon, authenticated
  using (true);

-- enquiries: no anon/authenticated policies -> blocked for public reads/writes.
-- The enquiry API and admin panel use the service-role client, which bypasses RLS.
