-- ============================================================================
-- Timeverse Hackathon 2026 - Supabase Database & Storage Setup
-- Run this entire script in your Supabase Dashboard -> SQL Editor
-- ============================================================================

-- 1. Create the registrations table
create table if not exists public.registrations (
    id uuid primary key default gen_random_uuid(),
    full_name text not null,
    email text not null,
    mobile_number text not null,
    college_name text not null,
    team_name text not null,
    team_leader_name text not null,
    number_of_members integer not null check (number_of_members >= 1 and number_of_members <= 4),
    member_names text not null,
    payment_screenshot_path text not null,
    payment_status text not null default 'pending' check (payment_status in ('pending', 'verified', 'rejected')),
    admin_notes text default '',
    verified_at timestamptz,
    created_at timestamptz not null default now()
);

-- Helpful index for sorting & filtering in Admin Dashboard
create index if not exists registrations_created_at_idx
    on public.registrations (created_at desc);

create index if not exists registrations_payment_status_idx
    on public.registrations (payment_status);

-- 2. Table Privileges & Row Level Security (RLS)
grant usage on schema public to anon, authenticated;
grant insert on table public.registrations to anon, authenticated;
grant select, update on table public.registrations to authenticated;

alter table public.registrations enable row level security;

-- Allow students (anonymous visitors) to submit a registration
drop policy if exists "Allow public registration insert" on public.registrations;
create policy "Allow public registration insert"
    on public.registrations
    for insert
    to anon, authenticated
    with check (
        payment_status = 'pending'
    );

-- Allow only the designated admin account (tantrautsav26@gmail.com) to read registrations
-- Note: Create this user in Supabase Dashboard -> Authentication -> Users -> Add user
drop policy if exists "Allow authenticated admins to view registrations" on public.registrations;
create policy "Allow authenticated admins to view registrations"
    on public.registrations
    for select
    to authenticated
    using (
        lower(auth.jwt() ->> 'email')  in ('codexclub.alsj@gmail.com', 'tantrautsav26@gmail.com')
    );

-- Allow only the designated admin account to update payment verification status & notes
drop policy if exists "Allow authenticated admins to update registrations" on public.registrations;
create policy "Allow authenticated admins to update registrations"
    on public.registrations
    for update
    to authenticated
    using (
        lower(auth.jwt() ->> 'email')  in ('codexclub.alsj@gmail.com', 'tantrautsav26@gmail.com')
    )
    with check (
        lower(auth.jwt() ->> 'email')  in ('codexclub.alsj@gmail.com', 'tantrautsav26@gmail.com')
    );

-- 3. Create Storage Bucket for payment screenshots (private bucket for privacy)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
    'payment-screenshots',
    'payment-screenshots',
    false,
    5242880, -- 5 MB limit
    array['image/png', 'image/jpeg', 'image/jpg', 'image/webp']
)
on conflict (id) do update
set
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

-- Allow students (anon) to upload their payment screenshot
drop policy if exists "Allow public screenshot upload" on storage.objects;
create policy "Allow public screenshot upload"
    on storage.objects
    for insert
    to anon, authenticated
    with check (
        bucket_id = 'payment-screenshots'
    );

-- Allow only the designated admin account to view / create signed URLs for payment screenshots
drop policy if exists "Allow authenticated admins to read screenshots" on storage.objects;
create policy "Allow authenticated admins to read screenshots"
    on storage.objects
    for select
    to authenticated
    using (
        bucket_id = 'payment-screenshots'
        and lower(auth.jwt() ->> 'email')  in ('codexclub.alsj@gmail.com', 'tantrautsav26@gmail.com')
    );

