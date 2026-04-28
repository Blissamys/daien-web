"use client";

import { useMemo, useState } from "react";
import { productVariants } from "@/data/site-data";

export default function SpecSelector() {
  const [selected, setSelected] = useState(productVariants[0].id);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const variant = useMemo(
    () => productVariants.find((item) => item.id === selected) ?? productVariants[0],
    [selected]
  );

  const startCheckout = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ variantId: selected })
      });

      const data = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !data.url) {
        throw new Error(data.error ?? "Failed to start Stripe checkout.");
      }

      window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error.");
      setLoading(false);
    }
  };

  return (
    <div className="section-card p-5 sm:p-7">
      <h2 className="text-2xl font-semibold text-slate-800">Choose Your Specification</h2>
      <div className="mt-4 space-y-3">
        {productVariants.map((item) => {
          const active = item.id === selected;
          return (
            <button
              key={item.id}
              onClick={() => setSelected(item.id)}
              className={`w-full rounded-xl border p-4 text-left transition-colors ${
                active ? "border-sky-500 bg-sky-50" : "border-sky-100 bg-white"
              }`}
            >
              <p className="font-semibold text-slate-800">{item.name}</p>
              <p className="text-sm text-slate-500">{item.note}</p>
              <p className="mt-1 text-sky-700">{item.price}</p>
            </button>
          );
        })}
      </div>
      <button
        onClick={startCheckout}
        disabled={loading}
        className="soft-button mt-5 w-full rounded-full bg-sky-600 px-6 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? "Redirecting to Stripe..." : "Pay with Stripe"}
      </button>
      <p className="mt-2 text-xs text-slate-500">
        Secure checkout opens on Stripe. You can configure live products via Stripe Price IDs.
      </p>
      {error ? <p className="mt-2 text-sm text-red-600">{error}</p> : null}
      <p className="mt-4 text-sm text-slate-600">
        Selected package: <span className="font-semibold">{variant.name}</span>
      </p>
    </div>
  );
}
