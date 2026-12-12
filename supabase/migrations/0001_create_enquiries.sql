-- Riqzora Shipping — Enquiries Schema & Row Level Security
-- Run this migration in Supabase SQL Editor or via Supabase CLI.

create extension if not exists "pgcrypto";

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_number text not null unique,
  enquiry_kind text not null default 'quote' check (enquiry_kind in ('quote', 'contact')),
  full_name text not null,
  company_name text,
  email text not null,
  phone text,
  service_type text not null,
  origin_city text,
  origin_country text,
  destination_city text,
  destination_country text,
  cargo_description text not null,
  cargo_weight text,
  cargo_dimensions text,
  container_type text,
  expected_shipping_date text,
  additional_instructions text,
  status text not null default 'New' check (
    status in ('New', 'Reviewing', 'Quoted', 'In Progress', 'Closed')
  ),
  created_at timestamptz not null default now()
);

create index if not exists idx_enquiries_created_at
  on public.enquiries (created_at desc);

create index if not exists idx_enquiries_status
  on public.enquiries (status);

create index if not exists idx_enquiries_reference_number
  on public.enquiries (reference_number);

-- Enable Row Level Security
alter table public.enquiries enable row level security;

-- Deny all public/anon reads and writes; only service_role (server API) can insert/manage.
drop policy if exists "Deny anon access to enquiries" on public.enquiries;
create policy "Deny anon access to enquiries"
  on public.enquiries
  for all
  to anon, authenticated
  using (false)
  with check (false);
