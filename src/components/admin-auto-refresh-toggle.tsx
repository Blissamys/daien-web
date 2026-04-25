"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminAutoRefreshToggle() {
  const router = useRouter();
  const [enabled, setEnabled] = useState(false);
  const [lastRefreshedAt, setLastRefreshedAt] = useState(() => new Date());
  const [refreshing, setRefreshing] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("Data refreshed");

  const refreshNow = useCallback((source: "manual" | "auto" = "manual") => {
    setRefreshing(true);
    setLastRefreshedAt(new Date());
    router.refresh();
    window.setTimeout(() => setRefreshing(false), 600);
    setToastMessage(source === "manual" ? "Data refreshed manually" : "Auto refresh completed");
    setShowToast(true);
    window.setTimeout(() => setShowToast(false), 1800);
  }, [router]);

  useEffect(() => {
    if (!enabled) return;
    const timer = window.setInterval(() => {
      refreshNow("auto");
    }, 30_000);
    return () => window.clearInterval(timer);
  }, [enabled, refreshNow]);

  return (
    <div className="relative flex items-center gap-2">
      <button
        onClick={() => setEnabled((prev) => !prev)}
        className={`rounded-full border px-4 py-2 text-sm font-semibold ${
          enabled ? "border-emerald-300 text-emerald-700" : "border-sky-200 text-slate-700"
        }`}
      >
        {enabled ? "Auto Refresh: On (30s)" : "Auto Refresh: Off"}
      </button>
      <button
        onClick={() => refreshNow("manual")}
        disabled={refreshing}
        className="rounded-full border border-sky-300 px-4 py-2 text-sm font-semibold text-sky-700 disabled:opacity-60"
      >
        {refreshing ? "Refreshing..." : "Refresh Now"}
      </button>
      <span className="text-xs text-slate-500">
        Last refreshed: {lastRefreshedAt.toLocaleTimeString("en-US", { hour12: false })}
      </span>
      {showToast ? (
        <div className="absolute -bottom-9 left-0 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 shadow-sm">
          {toastMessage}
        </div>
      ) : null}
    </div>
  );
}
