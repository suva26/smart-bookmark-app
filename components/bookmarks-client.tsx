"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Bookmark = {
  id: string;
  title: string;
  url: string;
  user_id: string;
  created_at: string;
};

export function BookmarksClient({
  userId,
  initialBookmarks
}: {
  userId: string;
  initialBookmarks: Bookmark[];
}) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(initialBookmarks);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const supabase = useMemo(() => createClient(), []);

  // Fetch bookmarks
  const fetchBookmarks = useCallback(async () => {
    const { data, error: fetchError } = await supabase
      .from("bookmarks")
      .select("id, title, url, user_id, created_at")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
      return;
    }

    setBookmarks(data ?? []);
  }, [supabase, userId]);

  // Realtime subscription
  useEffect(() => {
    const channel = supabase
      .channel(`bookmarks-${userId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "bookmarks",
          filter: `user_id=eq.${userId}`
        },
        async () => {
          await fetchBookmarks();
        }
      )
      .subscribe((status) => {
        if (status === "SUBSCRIBED") {
          void fetchBookmarks();
        }
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchBookmarks, supabase, userId]);

  // ADD BOOKMARK (FIXED)
  const addBookmark = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsSaving(true);

    const { data: insertedBookmark, error: insertError } = await supabase
      .from("bookmarks")
      .insert({
        title,
        url,
        user_id: userId   // ✅ IMPORTANT FIX
      })
      .select("id, title, url, user_id, created_at")
      .single();

    if (insertError) {
      setError(insertError.message);
      setIsSaving(false);
      return;
    }

    if (insertedBookmark) {
      setBookmarks((current) => [
        insertedBookmark,
        ...current
      ]);
    }

    setTitle("");
    setUrl("");
    setIsSaving(false);
  };

  // DELETE BOOKMARK
  const deleteBookmark = async (id: string) => {
    setError(null);

    const previousBookmarks = bookmarks;
    setBookmarks((current) =>
      current.filter((bookmark) => bookmark.id !== id)
    );

    const { error: deleteError } = await supabase
      .from("bookmarks")
      .delete()
      .eq("id", id)
      .eq("user_id", userId);

    if (deleteError) {
      setError(deleteError.message);
      setBookmarks(previousBookmarks);
    }
  };

  return (
    <section className="mt-8 space-y-6">
      <form
        onSubmit={addBookmark}
        className="grid gap-3 rounded-xl border border-slate-800 bg-slate-900 p-4"
      >
        <input
          required
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Bookmark title"
          className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2"
        />
        <input
          required
          type="url"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder="https://example.com"
          className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2"
        />
        <button
          disabled={isSaving}
          className="rounded-md bg-emerald-400 px-3 py-2 font-semibold text-slate-950 disabled:opacity-50"
        >
          {isSaving ? "Saving..." : "Add bookmark"}
        </button>
      </form>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <ul className="space-y-3">
        {bookmarks.map((bookmark) => (
          <li
            key={bookmark.id}
            className="flex items-center justify-between rounded-xl border border-slate-800 p-4"
          >
            <div>
              <p className="font-semibold">{bookmark.title}</p>
              <a
                className="text-sm text-sky-400 hover:underline"
                href={bookmark.url}
                target="_blank"
                rel="noreferrer"
              >
                {bookmark.url}
              </a>
            </div>
            <button
              onClick={() => deleteBookmark(bookmark.id)}
              className="rounded-md border border-red-400 px-3 py-1 text-sm text-red-300"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
