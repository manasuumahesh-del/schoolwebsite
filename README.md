# Shanthinikethana Vidya Mandir — School Website

ಶಾಂತಿನಿಕೇತನ ವಿದ್ಯಾ ಮಂದಿರ · Thimmaiah Education Society® · Bagalagunte, Bengaluru – 560 073

A complete, production-ready school website with a secure admin dashboard.

**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide icons · Supabase (PostgreSQL, Auth, Storage, Row Level Security) · Vercel

---

## What's included

**Public website**

| Page | Contents |
|---|---|
| `/` Home | Announcement bar, sticky navbar, full-screen parallax hero, animated statistics, about, why choose us, programmes, facilities, principal's message, gallery preview, announcements, upcoming events, achievements, testimonials, admissions call-to-action, contact & map, footer |
| `/about` | Introduction, vision & mission, history timeline, core values, principal's & management messages, teaching philosophy |
| `/academics` | Pre-primary / primary / middle / high school, curriculum, methodology, academic calendar, examination system |
| `/admissions` | Admission information, 5-step procedure, eligibility, required documents, **online enquiry form** (validated, saved to the database) |
| `/facilities` | Smart classrooms, science & computer labs, library, playground, transport, sports & yoga, safety, extracurricular |
| `/gallery` | Category filters, masonry grid, lightbox with keyboard navigation, video support (uploaded MP4 or YouTube link) |
| `/news-events` | All announcements and upcoming events |
| `/contact` | Contact details, contact form (saved to the database), Google Map |
| `/portal` | Parent & teacher portal landing (switched on later via feature flags) |

Also: SEO metadata, Open Graph, JSON-LD `School` schema, `sitemap.xml`, `robots.txt`, page transitions, a branded first-visit loader, WhatsApp button, back-to-top, `prefers-reduced-motion` support, keyboard focus styles and a skip link.

**Admin dashboard (`/admin`)**

- Secure login (Supabase Auth) and protected routes (server-side middleware checks the session **and** the user's role)
- Dashboard: totals for students, teachers, enquiries and events, charts (students & enquiries by class, enquiry pipeline), recent enquiries, events and announcements
- Add / edit / delete with search, filters, pagination and CSV export for: **Admission enquiries, Students, Teachers, Announcements, Events, Gallery (photo/video upload), Achievements, Testimonials, Classes & programmes, Contact messages**
- **Website content** editor: hero text, statistics, about, vision/mission/history, principal's & management messages, admissions note, email
- Role-based access: `admin` (everything) and `staff` (content, gallery, events, enquiries — but **not** student/teacher personal data)

---

## 1. Run locally on macOS

You need **Node.js 18.18 or newer** (20 LTS recommended).

```bash
# 1. Install Node.js (skip if `node -v` already shows v18.18+)
#    Option A: download the LTS installer from https://nodejs.org
#    Option B: with Homebrew
brew install node@20

# 2. Open Terminal in the project folder
cd ~/Downloads/shanthinikethana-vidya-mandir

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open **http://localhost:3000** in your browser.

### Demo mode (no setup needed)

If Supabase is not configured, the site runs in **demo mode**:

- Public pages show the bundled sample content.
- The admin dashboard works fully, storing changes **only in your browser** (localStorage).
- Log in at http://localhost:3000/admin/login with **`admin@demo.school` / `demo1234`**.
- Enquiries submitted from the website in demo mode appear in the demo admin of the same browser.

Demo mode is only for previewing. Connect Supabase (below) before going live — once it is connected, the demo login stops working.

### Production build on your Mac

```bash
npm run build
npm start          # http://localhost:3000
```

---

## 2. Configure Supabase

### 2.1 Create the project

1. Go to https://supabase.com → **New project**. Choose region **Mumbai (ap-south-1)** for the fastest speed in India.
2. Save the database password somewhere safe.

### 2.2 Create the database

In the Supabase Dashboard open **SQL Editor → New query**, then paste and **Run** each file in this order:

1. `supabase/migrations/001_schema.sql` — tables, validation constraints, roles, Row Level Security, storage bucket `media`
2. `supabase/migrations/002_seed.sql` — sample content (optional but recommended; replace it later from the admin)

> ⚠️ `002_seed.sql` clears the content tables before inserting sample rows. Run it only once, on a new project.

### 2.3 Add your keys

Supabase Dashboard → **Project Settings → API**. Copy the **Project URL** and the **anon public** key.

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://abcdefgh.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Restart `npm run dev`.

> 🔒 **Never** use the `service_role` key in this project. The website only needs the public anon key; all data access is enforced by Row Level Security in the database.

### 2.4 Create the first administrator

1. Supabase Dashboard → **Authentication → Users → Add user → Create new user**. Enter the principal's or office email and a strong password and tick **Auto Confirm User**.
2. **SQL Editor** → run (replace the email):

```sql
update public.profiles set role = 'admin', full_name = 'Office Administrator'
where email = 'office@yourschool.in';
```

3. Sign in at `/admin/login`.

To add a content editor who should **not** see student/teacher records, create the user the same way and set `role = 'staff'`.

New users start with the role `viewer`, which has no access. Users cannot change their own role.

### 2.5 Recommended Auth settings

Authentication → **Providers → Email**: turn **off** "Allow new users to sign up" so only you can create accounts.

### 2.6 What the security rules do

| Data | Public visitors | Staff | Admin |
|---|---|---|---|
| Content, programmes, published announcements/events/gallery/testimonials/achievements | read | read & write | read & write |
| Admission enquiries, contact messages | **submit only** (cannot read) | read, update | read, update, delete |
| Students, teachers | none | none | full |
| Media storage bucket | read files | upload/delete | upload/delete |

The database also validates every submission (Indian mobile number format, email format, allowed class names, length limits), and a trigger forces new public submissions to the `new` status, so the website form cannot be misused to write anything else.

---

## 3. Deploy to Vercel

1. Put the project on GitHub:
   ```bash
   git init && git add . && git commit -m "School website"
   # create an empty repo on github.com, then:
   git remote add origin https://github.com/<you>/svm-website.git
   git push -u origin main
   ```
2. Go to https://vercel.com → **Add New → Project** → import the repository. Vercel detects Next.js automatically.
3. Under **Environment Variables** add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` — your final address, e.g. `https://www.shanthinikethana.edu.in`
4. Click **Deploy**.
5. **Custom domain:** Project → Settings → Domains → add your domain and follow the DNS instructions.
6. In Supabase → **Authentication → URL Configuration**, set **Site URL** to the same address.

Public pages refresh from the database every 60 seconds, so admin edits appear on the website within a minute.

---

## 4. Everyday use (for the school office)

| Task | Where |
|---|---|
| Reply to admission enquiries | Admin → Admission enquiries → change status as you call parents; Export CSV for records |
| Post a holiday/exam notice | Admin → Announcements → Add (choose category; tick "Pin to top" for important notices) |
| Add an event | Admin → Events → Add |
| Upload photos or videos | Admin → Gallery → Add → Upload (JPG/PNG/WEBP up to 50 MB; MP4/WEBM; or paste a YouTube link) |
| Change hero text, principal's message, statistics | Admin → Website content |
| Change class structure on the Academics page | Admin → Classes & programmes |

**Things to replace with real information before launch** (all editable from the admin): principal's name, school email address, statistics, testimonials, achievements, history milestones and sample students/teachers. Social media links and office hours are in `src/lib/site.ts`. The academic calendar list is in `src/lib/data/sample.ts` (`academicCalendar`).

---

## 5. Parent & teacher portals (Phase 2)

The architecture is ready; the modules are off by default.

1. Run `supabase/migrations/003_portals.sql` (tables for classes, attendance, homework, exam results, timetable, fees — each protected by RLS so parents see **only their own child**, teachers can enter attendance/homework/marks).
2. Link accounts: create a user, set `profiles.role` to `parent` or `teacher`, then set `students.parent_user` or `teachers.user_id` to that user's id.
3. Set `NEXT_PUBLIC_ENABLE_PARENT_PORTAL=true` and/or `NEXT_PUBLIC_ENABLE_TEACHER_PORTAL=true` in Vercel.
4. Build the portal screens under `src/app/portal/...` using the same `store` pattern as the admin (`src/lib/data/store.ts`).

If you ever re-run `001_schema.sql`, re-run `003_portals.sql` afterwards (001 resets policies).

---

## 6. Project structure

```
src/
  app/
    (site)/            public pages (home, about, academics, admissions, facilities, gallery, news-events, contact, portal)
    admin/login/       staff login
    admin/(dash)/      dashboard, [resource] CRUD screens, website content editor
    layout.tsx         fonts, SEO metadata
    sitemap.ts robots.ts not-found.tsx
  components/
    home/              home page sections (hero, stats, programmes, testimonials…)
    site/              navbar, footer, gallery lightbox, forms, page hero
    admin/             admin shell, generic ResourceManager, toast
    ui/                Reveal/Stagger animations, counters, headings
  lib/
    site.ts            school identity: name, address, phones, navigation
    types.ts           data types
    validation.ts      zod schemas for public forms
    features.ts        portal feature flags
    admin/resources.ts admin tables, columns and form fields (add a section here)
    data/public.ts     server-side readers for public pages (with sample fallback)
    data/store.ts      client data layer (Supabase or demo localStorage)
    data/sample.ts     sample content + academic calendar
    data/facilities.ts facilities copy
    supabase/          browser and server clients
  middleware.ts        protects /admin routes
supabase/migrations/   001 schema & security · 002 seed · 003 portals
public/images/         school photos, logo, emblem · public/videos/ campus highlights
scripts/generate-seed.mjs  regenerates 002_seed.sql from sample.ts (npm run seed:sql)
```

**Adding a new admin section** (e.g. "Downloads"): create the table + RLS policies in SQL, then add one entry to `RESOURCES` in `src/lib/admin/resources.ts`; the list, search, form, validation and CSV export are generated automatically.

---

## 7. Troubleshooting

| Problem | Fix |
|---|---|
| Admin login says "does not have administrator access" | Run the `update public.profiles set role = 'admin' …` SQL for that email |
| "new row violates row-level security policy" | The signed-in user's role is `viewer`; promote to `staff` or `admin` |
| Uploaded image doesn't show on the site | Check that the `media` bucket exists and is public (created by 001) and that `NEXT_PUBLIC_SUPABASE_URL` is set on Vercel, then redeploy |
| Changes don't appear on the website | Wait up to 60 seconds and refresh |
| `npm install` fails on Mac | Update Node.js to 20 LTS; delete `node_modules` and `package-lock.json`, run `npm install` again |
