import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { BookmarksClient } from "@/components/bookmarks-client";
import { SignOutButton } from "@/components/sign-out-button";

export default async function BookmarksPage() {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/");
  }

  const { data: bookmarks, error } = await supabase
    .from("bookmarks")
    .select("id, title, url, user_id, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-6 py-10">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Your Bookmarks</h1>
          <p className="mt-2 text-slate-300">Signed in as {user.email}</p>
        </div>
        <SignOutButton />
      </header>

      <BookmarksClient userId={user.id} initialBookmarks={bookmarks ?? []} />
    </main>
  );
}
