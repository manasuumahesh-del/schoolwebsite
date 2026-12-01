-- =====================================================================
--  Shanthinikethana Vidya Mandir — database schema, roles & security
--  Run in Supabase Dashboard → SQL Editor (or `supabase db push`).
--  Safe to re-run: uses IF NOT EXISTS / OR REPLACE where possible.
-- =====================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------
-- Roles & profiles
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text,
  full_name   text,
  role        text not null default 'viewer'
              check (role in ('admin', 'staff', 'teacher', 'parent', 'viewer')),
  created_at  timestamptz not null default now()
);

-- New sign-ups get a 'viewer' profile (no access) until an admin promotes them.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', ''))
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users for each row execute function public.handle_new_user();

create or replace function public.current_role_name()
returns text language sql stable security definer set search_path = public as $$
  select coalesce((select role from public.profiles where id = auth.uid()), 'anon');
$$;

create or replace function public.is_admin()
returns boolean language sql stable as $$ select public.current_role_name() = 'admin'; $$;

-- admin OR staff (content editors)
create or replace function public.is_staff()
returns boolean language sql stable as $$ select public.current_role_name() in ('admin', 'staff'); $$;

-- updated_at helper
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$ begin new.updated_at = now(); return new; end $$;

-- ---------------------------------------------------------------------
-- Website content (key/value)
-- ---------------------------------------------------------------------
create table if not exists public.site_content (
  id          text generated always as (key) stored,
  key         text primary key check (key ~ '^[a-z0-9_]{2,60}$'),
  value       text not null default '' check (char_length(value) <= 5000),
  updated_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Academic programmes / class structure
-- ---------------------------------------------------------------------
create table if not exists public.programs (
  id          uuid primary key default gen_random_uuid(),
  stage       text not null check (char_length(stage) between 2 and 40),
  title       text not null check (char_length(title) between 2 and 120),
  classes     text not null check (char_length(classes) <= 120),
  age_group   text not null default '' check (char_length(age_group) <= 60),
  description text not null default '' check (char_length(description) <= 2000),
  highlights  text[] not null default '{}',
  image       text,
  sort_order  int not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Announcements & events
-- ---------------------------------------------------------------------
create table if not exists public.announcements (
  id          uuid primary key default gen_random_uuid(),
  title       text not null check (char_length(title) between 3 and 160),
  body        text not null default '' check (char_length(body) <= 4000),
  category    text not null default 'general'
              check (category in ('general', 'holiday', 'exam', 'activity', 'admission')),
  date        date not null default current_date,
  pinned      boolean not null default false,
  published   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table if not exists public.events (
  id          uuid primary key default gen_random_uuid(),
  title       text not null check (char_length(title) between 3 and 160),
  description text not null default '' check (char_length(description) <= 4000),
  event_date  date not null,
  start_time  time,
  location    text check (char_length(location) <= 160),
  category    text not null default 'academic'
              check (category in ('academic', 'cultural', 'sports', 'holiday', 'exam', 'meeting', 'trip')),
  published   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Gallery (images & videos)
-- ---------------------------------------------------------------------
create table if not exists public.gallery (
  id            uuid primary key default gen_random_uuid(),
  title         text not null check (char_length(title) between 2 and 160),
  category      text not null default 'campus'
                check (category in ('campus', 'classrooms', 'annual-day', 'sports', 'cultural', 'competitions', 'trips', 'activities')),
  media_type    text not null default 'image' check (media_type in ('image', 'video')),
  url           text not null check (char_length(url) <= 1000),
  thumbnail_url text check (char_length(thumbnail_url) <= 1000),
  published     boolean not null default true,
  created_at    timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Testimonials & achievements
-- ---------------------------------------------------------------------
create table if not exists public.testimonials (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 2 and 80),
  relation    text not null default '' check (char_length(relation) <= 80),
  quote       text not null check (char_length(quote) between 10 and 1000),
  rating      int not null default 5 check (rating between 1 and 5),
  published   boolean not null default true,
  created_at  timestamptz not null default now()
);

create table if not exists public.achievements (
  id            uuid primary key default gen_random_uuid(),
  title         text not null check (char_length(title) between 3 and 160),
  student_name  text not null default '' check (char_length(student_name) <= 120),
  category      text not null default 'Academics' check (char_length(category) <= 40),
  year          text not null default to_char(now(), 'YYYY') check (year ~ '^[0-9]{4}$'),
  description   text not null default '' check (char_length(description) <= 1000),
  published     boolean not null default true,
  created_at    timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Students & teachers (private — admin only)
-- ---------------------------------------------------------------------
create table if not exists public.students (
  id            uuid primary key default gen_random_uuid(),
  admission_no  text not null unique check (char_length(admission_no) between 3 and 30),
  full_name     text not null check (char_length(full_name) between 2 and 80),
  class_name    text not null,
  section       text not null default 'A' check (char_length(section) <= 5),
  gender        text not null default '' check (gender in ('', 'Male', 'Female', 'Other')),
  dob           date,
  parent_name   text not null default '',
  phone         text not null default '' check (phone = '' or phone ~ '^(\+91)?[6-9][0-9]{9}$'),
  address       text,
  status        text not null default 'active' check (status in ('active', 'inactive', 'alumni')),
  parent_user   uuid references auth.users(id) on delete set null,   -- for the future parent portal
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create table if not exists public.teachers (
  id             uuid primary key default gen_random_uuid(),
  full_name      text not null check (char_length(full_name) between 2 and 80),
  designation    text not null default 'Teacher',
  subject        text not null default '',
  qualification  text not null default '',
  phone          text not null default '' check (phone = '' or phone ~ '^(\+91)?[6-9][0-9]{9}$'),
  email          text check (email is null or email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  joined_on      date,
  status         text not null default 'active' check (status in ('active', 'on-leave', 'inactive')),
  user_id        uuid references auth.users(id) on delete set null,   -- for the future teacher portal
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Public form submissions
-- ---------------------------------------------------------------------
create table if not exists public.admission_enquiries (
  id               uuid primary key default gen_random_uuid(),
  student_name     text not null check (char_length(student_name) between 2 and 80),
  parent_name      text not null check (char_length(parent_name) between 2 and 80),
  phone            text not null check (phone ~ '^(\+91)?[6-9][0-9]{9}$'),
  email            text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 120),
  class_applying   text not null check (class_applying in (
                     'Pre-Nursery','LKG','UKG','Class 1','Class 2','Class 3','Class 4','Class 5',
                     'Class 6','Class 7','Class 8','Class 9','Class 10')),
  previous_school  text check (char_length(previous_school) <= 120),
  message          text check (char_length(message) <= 1000),
  status           text not null default 'new'
                   check (status in ('new', 'contacted', 'visit-scheduled', 'admitted', 'closed')),
  created_at       timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 2 and 80),
  email       text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 120),
  phone       text check (char_length(phone) <= 20),
  subject     text not null check (char_length(subject) between 3 and 120),
  message     text not null check (char_length(message) between 10 and 2000),
  status      text not null default 'new' check (status in ('new', 'replied', 'closed')),
  created_at  timestamptz not null default now()
);

-- Force new public submissions to start as 'new' (anon users cannot set status)
create or replace function public.force_new_status()
returns trigger language plpgsql as $$
begin
  if not public.is_staff() then new.status := 'new'; new.created_at := now(); end if;
  return new;
end $$;

drop trigger if exists enquiries_force_status on public.admission_enquiries;
create trigger enquiries_force_status before insert on public.admission_enquiries
  for each row execute function public.force_new_status();
drop trigger if exists contacts_force_status on public.contact_messages;
create trigger contacts_force_status before insert on public.contact_messages
  for each row execute function public.force_new_status();

-- updated_at triggers
do $$
declare t text;
begin
  foreach t in array array['programs','announcements','events','students','teachers','site_content'] loop
    execute format('drop trigger if exists %I_touch on public.%I', t, t);
    execute format('create trigger %I_touch before update on public.%I for each row execute function public.touch_updated_at()', t, t);
  end loop;
end $$;

-- Helpful indexes
create index if not exists idx_announcements_pub on public.announcements (published, pinned desc, date desc);
create index if not exists idx_events_date on public.events (published, event_date);
create index if not exists idx_gallery_pub on public.gallery (published, created_at desc);
create index if not exists idx_enquiries_created on public.admission_enquiries (created_at desc);
create index if not exists idx_students_class on public.students (class_name, section);

-- =====================================================================
--  ROW LEVEL SECURITY
-- =====================================================================
alter table public.profiles            enable row level security;
alter table public.site_content        enable row level security;
alter table public.programs            enable row level security;
alter table public.announcements       enable row level security;
alter table public.events              enable row level security;
alter table public.gallery             enable row level security;
alter table public.testimonials        enable row level security;
alter table public.achievements        enable row level security;
alter table public.students            enable row level security;
alter table public.teachers            enable row level security;
alter table public.admission_enquiries enable row level security;
alter table public.contact_messages    enable row level security;

-- Drop old policies so the script is re-runnable
do $$
declare r record;
begin
  for r in select policyname, tablename from pg_policies where schemaname = 'public' loop
    execute format('drop policy if exists %I on public.%I', r.policyname, r.tablename);
  end loop;
end $$;

-- profiles: users see their own; admins see & manage all
create policy "profiles self read"   on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "profiles admin write" on public.profiles for update using (public.is_admin()) with check (public.is_admin());

-- Public website content: everyone may read (published rows); staff manage
create policy "content public read" on public.site_content for select using (true);
create policy "content staff write" on public.site_content for all using (public.is_staff()) with check (public.is_staff());

create policy "programs public read" on public.programs for select using (true);
create policy "programs staff write" on public.programs for all using (public.is_staff()) with check (public.is_staff());

create policy "announcements public read" on public.announcements for select using (published or public.is_staff());
create policy "announcements staff write" on public.announcements for all using (public.is_staff()) with check (public.is_staff());

create policy "events public read" on public.events for select using (published or public.is_staff());
create policy "events staff write" on public.events for all using (public.is_staff()) with check (public.is_staff());

create policy "gallery public read" on public.gallery for select using (published or public.is_staff());
create policy "gallery staff write" on public.gallery for all using (public.is_staff()) with check (public.is_staff());

create policy "testimonials public read" on public.testimonials for select using (published or public.is_staff());
create policy "testimonials staff write" on public.testimonials for all using (public.is_staff()) with check (public.is_staff());

create policy "achievements public read" on public.achievements for select using (published or public.is_staff());
create policy "achievements staff write" on public.achievements for all using (public.is_staff()) with check (public.is_staff());

-- Students & teachers: ADMIN ONLY (personal data)
create policy "students admin all" on public.students for all using (public.is_admin()) with check (public.is_admin());
create policy "teachers admin all" on public.teachers for all using (public.is_admin()) with check (public.is_admin());

-- Enquiries & contact: anyone can submit; only staff can read / update / delete
create policy "enquiries public insert" on public.admission_enquiries for insert to anon, authenticated with check (true);
create policy "enquiries staff read"    on public.admission_enquiries for select using (public.is_staff());
create policy "enquiries staff update"  on public.admission_enquiries for update using (public.is_staff()) with check (public.is_staff());
create policy "enquiries admin delete"  on public.admission_enquiries for delete using (public.is_admin());

create policy "contacts public insert" on public.contact_messages for insert to anon, authenticated with check (true);
create policy "contacts staff read"    on public.contact_messages for select using (public.is_staff());
create policy "contacts staff update"  on public.contact_messages for update using (public.is_staff()) with check (public.is_staff());
create policy "contacts admin delete"  on public.contact_messages for delete using (public.is_admin());

-- =====================================================================
--  STORAGE — public "media" bucket for gallery images, videos, documents
-- =====================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 52428800,
        array['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm','application/pdf'])
on conflict (id) do update set public = true,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "media public read"   on storage.objects;
drop policy if exists "media staff insert"  on storage.objects;
drop policy if exists "media staff update"  on storage.objects;
drop policy if exists "media staff delete"  on storage.objects;

create policy "media public read"  on storage.objects for select using (bucket_id = 'media');
create policy "media staff insert" on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.is_staff());
create policy "media staff update" on storage.objects for update to authenticated using (bucket_id = 'media' and public.is_staff());
create policy "media staff delete" on storage.objects for delete to authenticated using (bucket_id = 'media' and public.is_staff());
