"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function SignOutButton() {
  const router = useRouter();

  const signOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.refresh();
    router.push("/");
  };

  return (
    <button
      onClick={signOut}
      className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium hover:bg-slate-900"
    >
      Sign out
    </button>
  );
}
