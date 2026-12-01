-- =====================================================================
--  OPTIONAL — Parent & Teacher portal tables (Phase 2)
--  Run only when you are ready to activate the portals, then set
--  NEXT_PUBLIC_ENABLE_PARENT_PORTAL / NEXT_PUBLIC_ENABLE_TEACHER_PORTAL=true.
--
--  Linking accounts:
--   * Parent: create a Supabase Auth user, set profiles.role = 'parent',
--             then set students.parent_user = <that user id>.
--   * Teacher: create a user, set profiles.role = 'teacher',
--             then set teachers.user_id = <that user id>.
-- =====================================================================

create or replace function public.is_teacher()
returns boolean language sql stable as $$ select public.current_role_name() = 'teacher'; $$;

-- Which students belong to the logged-in parent
create or replace function public.is_parent_of(sid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.students s where s.id = sid and s.parent_user = auth.uid());
$$;

create table if not exists public.classes (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,                 -- e.g. 'Class 5'
  section      text not null default 'A',
  class_teacher uuid references public.teachers(id) on delete set null,
  unique (name, section)
);

create table if not exists public.attendance (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid not null references public.students(id) on delete cascade,
  date        date not null default current_date,
  status      text not null check (status in ('present', 'absent', 'late', 'leave')),
  marked_by   uuid references auth.users(id),
  created_at  timestamptz not null default now(),
  unique (student_id, date)
);

create table if not exists public.homework (
  id          uuid primary key default gen_random_uuid(),
  class_name  text not null,
  section     text not null default 'A',
  subject     text not null,
  title       text not null check (char_length(title) between 3 and 160),
  details     text not null default '',
  due_date    date,
  attachment  text,
  created_by  uuid references auth.users(id),
  created_at  timestamptz not null default now()
);

create table if not exists public.exam_results (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid not null references public.students(id) on delete cascade,
  exam_name   text not null,                 -- e.g. 'FA-2', 'SA-1'
  subject     text not null,
  max_marks   numeric(5,1) not null check (max_marks > 0),
  marks       numeric(5,1) not null check (marks >= 0),
  entered_by  uuid references auth.users(id),
  created_at  timestamptz not null default now(),
  check (marks <= max_marks),
  unique (student_id, exam_name, subject)
);

create table if not exists public.timetable (
  id          uuid primary key default gen_random_uuid(),
  class_name  text not null,
  section     text not null default 'A',
  day         smallint not null check (day between 1 and 6),   -- 1 = Monday
  period      smallint not null check (period between 1 and 10),
  subject     text not null,
  teacher_id  uuid references public.teachers(id) on delete set null,
  unique (class_name, section, day, period)
);

create table if not exists public.fees (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid not null references public.students(id) on delete cascade,
  term        text not null,
  amount      numeric(10,2) not null check (amount >= 0),
  paid        numeric(10,2) not null default 0 check (paid >= 0),
  due_date    date,
  status      text generated always as (case when paid >= amount then 'paid' when paid > 0 then 'partial' else 'due' end) stored,
  created_at  timestamptz not null default now()
);

alter table public.classes      enable row level security;
alter table public.attendance   enable row level security;
alter table public.homework     enable row level security;
alter table public.exam_results enable row level security;
alter table public.timetable    enable row level security;
alter table public.fees         enable row level security;

-- Re-runnable: drop this file's policies first
do $$
declare r record;
begin
  for r in select policyname, tablename from pg_policies where schemaname = 'public'
    and (tablename in ('classes','attendance','homework','exam_results','timetable','fees')
         or policyname in ('students teacher read','students parent read')) loop
    execute format('drop policy if exists %I on public.%I', r.policyname, r.tablename);
  end loop;
end $$;

-- Admin: everything
create policy "classes admin"    on public.classes      for all using (public.is_admin()) with check (public.is_admin());
create policy "attendance admin" on public.attendance   for all using (public.is_admin()) with check (public.is_admin());
create policy "homework admin"   on public.homework     for all using (public.is_admin()) with check (public.is_admin());
create policy "results admin"    on public.exam_results for all using (public.is_admin()) with check (public.is_admin());
create policy "timetable admin"  on public.timetable    for all using (public.is_admin()) with check (public.is_admin());
create policy "fees admin"       on public.fees         for all using (public.is_admin()) with check (public.is_admin());

-- Teachers: read classes/timetable; write attendance, homework, marks
create policy "classes teacher read"   on public.classes   for select using (public.is_teacher());
create policy "timetable teacher read" on public.timetable for select using (public.is_teacher());
create policy "attendance teacher"     on public.attendance   for all using (public.is_teacher()) with check (public.is_teacher());
create policy "homework teacher"       on public.homework     for all using (public.is_teacher()) with check (public.is_teacher());
create policy "results teacher"        on public.exam_results for all using (public.is_teacher()) with check (public.is_teacher());
create policy "students teacher read"  on public.students     for select using (public.is_teacher());

-- Parents: read only their own child's records
create policy "students parent read"   on public.students     for select using (parent_user = auth.uid());
create policy "attendance parent read" on public.attendance   for select using (public.is_parent_of(student_id));
create policy "results parent read"    on public.exam_results for select using (public.is_parent_of(student_id));
create policy "fees parent read"       on public.fees         for select using (public.is_parent_of(student_id));
create policy "homework parent read"   on public.homework     for select using (
  exists (select 1 from public.students s where s.parent_user = auth.uid() and s.class_name = homework.class_name and s.section = homework.section));
create policy "timetable parent read"  on public.timetable    for select using (
  exists (select 1 from public.students s where s.parent_user = auth.uid() and s.class_name = timetable.class_name and s.section = timetable.section));
