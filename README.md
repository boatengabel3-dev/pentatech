# TEAM PENTATECH website

Rebuilt site for **TEAM PENTATECH — Building Tomorrow, Today.** Same content and page order as the original, with a new editorial dark design and a real admin panel (`/admin`) where everything can be added, edited, hidden, reordered and uploaded.

Stack: React 18 + Vite + TypeScript, React Router, Framer Motion, Supabase (database, login, image storage).

## 1. Run it locally (works immediately, no setup)

Make sure your terminal is inside the project root folder (the folder containing `package.json`), then run:

```bash
npm install --include=dev
npm run dev
```

Open `http://localhost:3000` in your browser. Go to `http://localhost:3000/admin` — Local Host Admin unlocks automatically on `localhost` (if you access `/admin` on a preview URL, enter passcode **`admin`**).

Without Supabase, edits, uploads, and form messages save locally in your browser's `localStorage`. Complete step 2 when you want edits shared across visitors.

## 2. Connect Supabase (needed for real use)

1. Create a free project at <https://supabase.com>.
2. **SQL Editor → New query**, paste all of `supabase/schema.sql`, run it. This creates the tables, security rules and the `media` image bucket.
3. **Authentication → Users → Add user**: create your admin email + password (tick *Auto confirm*).
4. Back in the SQL Editor run (with your email):
   ```sql
   insert into public.admins (email) values ('you@example.com');
   ```
   Only emails in this table can edit anything, even if other accounts exist.
5. **Project Settings → API**: copy the *Project URL* and the *anon public* key.
6. Copy `.env.example` to `.env` and fill:
   ```
   VITE_SUPABASE_URL=...
   VITE_SUPABASE_ANON_KEY=...
   ```
7. Restart `npm run dev`, open `/admin`, sign in with the email + password from step 3.
8. On the dashboard click **Import starter content** once. This copies the original Pentatech content into your database so you can edit it.

## 3. Deploy to Vercel

1. Push this folder to GitHub and import it in Vercel (framework: Vite).
2. Add the same two `VITE_SUPABASE_*` environment variables in Vercel → Settings → Environment Variables.
3. Deploy. `vercel.json` already routes every URL to the app so `/admin` and `/projects/...` work on refresh.

Do **not** set `VITE_DEMO_ADMIN_PASSCODE` in production. It is only used when Supabase is not configured.

## What the admin can do

| Area | What you can edit |
| --- | --- |
| **Dashboard** | Counts, unread messages, one-click starter import |
| **Inbox** | Contact messages and membership applications from the site (reply, mark read, accept, decline, delete) |
| **Projects / Innovation / Achievements / Events / Team / Partners** | Add, edit, delete, hide, reorder; upload images; tags; links |
| **Site text & images** | Every headline, paragraph, button label, link, hero image, contact detail and social link. Wrap words in `*stars*` in a title for italic gold emphasis |
| **Page sections** | Home metrics, pillars, community cards, About values and timeline, community chapters and programs, contact hubs, menu links |
| **Media library** | Drag-and-drop upload, copy link, delete. Large photos are resized and converted to WebP automatically |

Hidden items stay in the admin but disappear from the site. The **Team** section is hidden on the About page until you publish real members (the original had sample placeholders only).

## Image uploads

Any image field has **Upload image** (from your device), **Library** (previous uploads and built-in images) and a URL box. With Supabase, files go to the public `media` bucket; only admins can upload or delete.

## Project structure

```
src/
  lib/schemas.ts   what each list contains (adding a field here adds it to the admin form)
  lib/blocks.ts    every editable piece of text, with its default
  lib/seed.ts      starter content from the original site
  lib/store.ts     data layer: Supabase, or local demo mode
  pages/           public pages
  admin/           admin panel (loaded only when /admin is opened)
  styles.css       design tokens and public styles
supabase/schema.sql  database, security rules, storage bucket
```

## Notes

- Contact and application forms save to the admin **Inbox**. They do not send email. Check the inbox, or add a Supabase database webhook / edge function later if you want email alerts.
- Placeholder content carried over from the original (partner descriptions, timeline, regional hub emails, phone number, social links) should be replaced with real details from **Site text & images** and the section editors.
- `npm run typecheck` runs the TypeScript checker.
