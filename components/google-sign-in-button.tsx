"use client";

import { createClient } from "@/lib/supabase/client";

export function GoogleSignInButton() {
  const signInWithGoogle = async () => {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=/bookmarks`
      }
    });
  };

  return (
    <button
      onClick={signInWithGoogle}
      className="rounded-lg bg-white px-5 py-3 font-semibold text-slate-900 transition hover:bg-slate-200"
    >
      Continue with Google
    </button>
  );
}
