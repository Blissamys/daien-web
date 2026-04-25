"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminLogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const logout = async () => {
    setLoading(true);
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <button
      onClick={logout}
      disabled={loading}
      className="rounded-full border border-sky-200 px-4 py-2 text-sm font-semibold text-slate-700 disabled:opacity-70"
    >
      {loading ? "Signing out..." : "Sign Out"}
    </button>
  );
}
