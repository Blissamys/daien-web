"use client";

import { useState } from "react";
import { faqData } from "@/data/site-data";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="section-card p-5 sm:p-7">
      <h2 className="text-2xl font-semibold text-slate-800">Frequently Asked Questions</h2>
      <div className="mt-4 space-y-3">
        {faqData.map((item, i) => {
          const expanded = open === i;
          return (
            <div key={item.q} className="rounded-xl border border-sky-100 bg-sky-50/60">
              <button
                className="flex w-full items-center justify-between px-4 py-3 text-left text-base font-medium text-slate-700"
                onClick={() => setOpen(expanded ? null : i)}
              >
                <span>{item.q}</span>
                <span className="ml-3 text-sky-700">{expanded ? "−" : "+"}</span>
              </button>
              <div
                className={`grid transition-all duration-300 ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <p className="overflow-hidden px-4 pb-4 text-sm text-slate-600">{item.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
