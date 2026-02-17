-- Enable RLS
alter table public.bookmarks enable row level security;
alter table public.bookmarks replica identity full;

-- Drop old policies
drop policy if exists "Users can read their own bookmarks" on public.bookmarks;
drop policy if exists "Users can insert their own bookmarks" on public.bookmarks;
drop policy if exists "Users can delete their own bookmarks" on public.bookmarks;

-- SELECT policy
create policy "Users can read their own bookmarks"
on public.bookmarks
for select
to public
using (auth.uid() = user_id);

-- INSERT policy (CORRECT VERSION)
create policy "Users can insert their own bookmarks"
on public.bookmarks
for insert
to public
with check (auth.uid() = user_id);

-- DELETE policy
create policy "Users can delete their own bookmarks"
on public.bookmarks
for delete
to public
using (auth.uid() = user_id);

-- Enable realtime
alter publication supabase_realtime add table public.bookmarks;
