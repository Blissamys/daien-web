"use client";

import { useState } from "react";
import type { PaidOrder } from "@/lib/order-store";

type AdminOrdersTableProps = {
  orders: PaidOrder[];
  formatAmount: (amount: number | null, currency: string | null) => string;
};

export default function AdminOrdersTable({ orders, formatAmount }: AdminOrdersTableProps) {
  const [showEmail, setShowEmail] = useState(true);
  const [showAmount, setShowAmount] = useState(true);
  const [showCreatedAt, setShowCreatedAt] = useState(true);

  const colSpan = 1 + (showEmail ? 1 : 0) + (showAmount ? 1 : 0) + (showCreatedAt ? 1 : 0);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-3 rounded-xl border border-sky-100 bg-sky-50/60 p-3">
        <p className="text-xs font-semibold text-slate-600">Columns</p>
        <label className="flex items-center gap-1 text-xs text-slate-700">
          <input type="checkbox" checked={showEmail} onChange={(e) => setShowEmail(e.target.checked)} />
          Email
        </label>
        <label className="flex items-center gap-1 text-xs text-slate-700">
          <input type="checkbox" checked={showAmount} onChange={(e) => setShowAmount(e.target.checked)} />
          Amount
        </label>
        <label className="flex items-center gap-1 text-xs text-slate-700">
          <input
            type="checkbox"
            checked={showCreatedAt}
            onChange={(e) => setShowCreatedAt(e.target.checked)}
          />
          Created At
        </label>
      </div>

      <div className="overflow-x-auto rounded-xl border border-sky-100">
        <table className="min-w-full bg-white text-left text-sm">
          <thead className="bg-sky-50 text-slate-700">
            <tr>
              <th className="px-4 py-3 font-semibold">Order ID</th>
              {showEmail ? <th className="px-4 py-3 font-semibold">Customer Email</th> : null}
              {showAmount ? <th className="px-4 py-3 font-semibold">Amount</th> : null}
              {showCreatedAt ? <th className="px-4 py-3 font-semibold">Created At (UTC)</th> : null}
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td className="px-4 py-6 text-slate-500" colSpan={colSpan}>
                  No paid orders yet.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.checkoutSessionId} className="border-t border-sky-50">
                  <td className="px-4 py-3 font-mono text-xs text-slate-700">{order.checkoutSessionId}</td>
                  {showEmail ? <td className="px-4 py-3 text-slate-700">{order.customerEmail ?? "N/A"}</td> : null}
                  {showAmount ? (
                    <td className="px-4 py-3 text-slate-700">{formatAmount(order.amountTotal, order.currency)}</td>
                  ) : null}
                  {showCreatedAt ? <td className="px-4 py-3 text-slate-600">{order.createdAt}</td> : null}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
