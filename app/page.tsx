import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { GoogleSignInButton } from "@/components/google-sign-in-button";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/bookmarks");
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-6 text-center">
      <h1 className="text-4xl font-bold">Smart Bookmark App</h1>
      <p className="mt-4 text-slate-300">Store private bookmarks and sync updates across tabs in real-time.</p>
      <div className="mt-8">
        <GoogleSignInButton />
      </div>
      <p className="mt-6 text-sm text-slate-400">
        Already logged in? <Link className="underline" href="/bookmarks">Go to bookmarks</Link>
      </p>
    </main>
  );
}
