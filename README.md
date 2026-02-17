# Smart Bookmark App

A Next.js App Router app that uses Supabase for:
- Google OAuth login
- Private per-user bookmark storage
- Real-time bookmark list syncing between tabs

## Prerequisites (what to download/install)

- Node.js (v18.17+ recommended)
- npm (v9+ recommended)
- A Supabase project
- Google OAuth credentials in Google Cloud Console

A quick checklist is also provided in `requirements.txt`.

## 1) Create Supabase project

1. In Supabase Auth > Providers, enable **Google** provider.
2. Disable **Email** provider to enforce Google OAuth-only auth.
3. Add redirect URL:
   - `http://localhost:3000/auth/callback`
4. In SQL Editor, run `supabase/schema.sql`.

## 2) Configure env vars

Create `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## 3) Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` and sign in with Google.
