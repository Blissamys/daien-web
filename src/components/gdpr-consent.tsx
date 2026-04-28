"use client";

import { useState } from "react";

const KEY = "Daneenon-gdpr-consent-v1";

export default function GDPRConsent() {
  const [open, setOpen] = useState(() => {
    if (typeof window === "undefined") return false;
    return !window.localStorage.getItem(KEY);
  });

  const accept = () => {
    window.localStorage.setItem(KEY, "accepted");
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-x-3 bottom-3 z-50 rounded-2xl border border-sky-200 bg-white p-4 shadow-lg sm:inset-x-auto sm:right-4 sm:w-[420px]">
      <p className="text-sm text-slate-600">
        We use cookies and limited analytics to improve your experience and measure website performance under GDPR-compliant standards.
      </p>
      <div className="mt-3 flex gap-2">
        <button
          onClick={accept}
          className="soft-button rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-white"
        >
          Accept
        </button>
        <button
          onClick={() => setOpen(false)}
          className="rounded-full border border-sky-200 px-4 py-2 text-sm font-semibold text-slate-600"
        >
          Close
        </button>
      </div>
    </div>
  );
}
