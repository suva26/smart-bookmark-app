# 🔖 Smart Bookmark App

A fullstack bookmark management application built using Next.js 14 and Supabase.  
Users can securely log in using Google OAuth and manage their personal bookmarks with real-time synchronization.

---

# 🚀 Live Demo

Vercel Deployment:  
https://your-vercel-url.vercel.app

GitHub Repository:  
https://github.com/your-username/smart-bookmark-app

---

# ✨ Features

- 🔐 Google OAuth Authentication (Supabase Auth)
- 👤 Private per-user bookmarks (Row Level Security)
- ⚡ Real-time updates across multiple tabs
- ➕ Add bookmarks
- ❌ Delete bookmarks
- 🔄 Automatic sync without page refresh
- 🌐 Secure cloud deployment using Vercel

---

# 🛠️ Tech Stack

Frontend:
- Next.js 14 (App Router)
- React
- TypeScript
- Tailwind CSS

Backend:
- Supabase
  - Supabase Auth (Google OAuth)
  - Supabase Database (PostgreSQL)
  - Supabase Realtime
  - Row Level Security (RLS)

Deployment:
- Vercel

---

# 🔐 Authentication & Security

This app uses Supabase Authentication with Google OAuth.

Security is enforced using Supabase Row Level Security (RLS):

Users can:
- Read only their own bookmarks
- Insert only their own bookmarks
- Delete only their own bookmarks

Policy example:

```sql
create policy "Users can insert their own bookmarks"
on public.bookmarks
for insert
with check (auth.uid() = user_id);
