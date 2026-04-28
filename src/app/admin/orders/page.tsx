import { redirect } from "next/navigation";
import Link from "next/link";
import AdminLogoutButton from "@/components/admin-logout-button";
import AdminAutoRefreshToggle from "@/components/admin-auto-refresh-toggle";
import AdminOrdersTable from "@/components/admin-orders-table";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { countPaidOrders, listPaidOrders, summarizePaidOrders } from "@/lib/order-store";

function formatAmount(amount: number | null, currency: string | null) {
  if (amount === null) return "N/A";
  const code = (currency ?? "EUR").toUpperCase();
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: code }).format(amount / 100);
  } catch {
    return `${(amount / 100).toFixed(2)} ${code}`;
  }
}

function formatDateInput(date: Date): string {
  return date.toISOString().slice(0, 10);
}

type AdminOrdersPageProps = {
  searchParams: Promise<{ from?: string; to?: string; q?: string; sort?: string; page?: string; limit?: string }>;
};

export default async function AdminOrdersPage({ searchParams }: AdminOrdersPageProps) {
  const authed = await isAdminAuthenticated();
  if (!authed) redirect("/admin/login");

  const params = await searchParams;
  const from = params.from ?? "";
  const to = params.to ?? "";
  const q = params.q ?? "";
  const sort = params.sort ?? "created_desc";
  const limitParam = Number.parseInt(params.limit ?? "25", 10);
  const pageSize = [10, 25, 50, 100].includes(limitParam) ? limitParam : 25;
  const page = Math.max(1, Number.parseInt(params.page ?? "1", 10) || 1);
  const offset = (page - 1) * pageSize;
  const [orders, total, summary] = await Promise.all([
    listPaidOrders({
      limit: pageSize,
      offset,
      from,
      to,
      q,
      sort: sort as "created_desc" | "created_asc" | "amount_desc" | "amount_asc"
    }),
    countPaidOrders({ from, to, q }),
    summarizePaidOrders({ from, to, q })
  ]);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const exportHref = `/api/orders/export?limit=5000&from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&q=${encodeURIComponent(q)}&sort=${encodeURIComponent(sort)}`;
  const prevPage = Math.max(1, page - 1);
  const nextPage = Math.min(totalPages, page + 1);
  const baseParams = `from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&q=${encodeURIComponent(q)}&sort=${encodeURIComponent(sort)}&limit=${pageSize}`;
  const now = new Date();
  const today = formatDateInput(now);
  const sevenDaysAgo = formatDateInput(new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000));
  const thirtyDaysAgo = formatDateInput(new Date(now.getTime() - 29 * 24 * 60 * 60 * 1000));
  const todayPresetHref = `/admin/orders?from=${encodeURIComponent(today)}&to=${encodeURIComponent(today)}&q=${encodeURIComponent(q)}&sort=${encodeURIComponent(sort)}&limit=${pageSize}&page=1`;
  const weekPresetHref = `/admin/orders?from=${encodeURIComponent(sevenDaysAgo)}&to=${encodeURIComponent(today)}&q=${encodeURIComponent(q)}&sort=${encodeURIComponent(sort)}&limit=${pageSize}&page=1`;
  const monthPresetHref = `/admin/orders?from=${encodeURIComponent(thirtyDaysAgo)}&to=${encodeURIComponent(today)}&q=${encodeURIComponent(q)}&sort=${encodeURIComponent(sort)}&limit=${pageSize}&page=1`;
  const clearPresetHref = `/admin/orders?from=&to=&q=${encodeURIComponent(q)}&sort=${encodeURIComponent(sort)}&limit=${pageSize}&page=1`;

  return (
    <div className="Daneenon-container pb-12 pt-6">
      <div className="section-card p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Admin Orders Dashboard</h1>
            <p className="text-sm text-slate-600">Showing page {page} of {totalPages} ({total} matched orders).</p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/admin/launch"
              className="rounded-full border border-sky-200 px-4 py-2 text-sm font-semibold text-slate-700"
            >
              Launch Checklist
            </Link>
            <AdminAutoRefreshToggle />
            <AdminLogoutButton />
          </div>
        </div>

        <form className="mt-4 grid gap-3 rounded-xl border border-sky-100 bg-sky-50/50 p-4 sm:grid-cols-7">
          <label className="text-sm text-slate-700">
            Search (Order ID / Email)
            <input
              type="text"
              name="q"
              defaultValue={q}
              placeholder="cs_test... or email"
              className="mt-1 w-full rounded-lg border border-sky-200 bg-white px-3 py-2 outline-none ring-sky-400 focus:ring"
            />
          </label>
          <label className="text-sm text-slate-700">
            From (UTC date)
            <input
              type="date"
              name="from"
              defaultValue={from}
              className="mt-1 w-full rounded-lg border border-sky-200 bg-white px-3 py-2 outline-none ring-sky-400 focus:ring"
            />
          </label>
          <label className="text-sm text-slate-700">
            To (UTC date)
            <input
              type="date"
              name="to"
              defaultValue={to}
              className="mt-1 w-full rounded-lg border border-sky-200 bg-white px-3 py-2 outline-none ring-sky-400 focus:ring"
            />
          </label>
          <label className="text-sm text-slate-700">
            Sort
            <select
              name="sort"
              defaultValue={sort}
              className="mt-1 w-full rounded-lg border border-sky-200 bg-white px-3 py-2 outline-none ring-sky-400 focus:ring"
            >
              <option value="created_desc">Newest First</option>
              <option value="created_asc">Oldest First</option>
              <option value="amount_desc">Amount High to Low</option>
              <option value="amount_asc">Amount Low to High</option>
            </select>
          </label>
          <label className="text-sm text-slate-700">
            Rows Per Page
            <select
              name="limit"
              defaultValue={String(pageSize)}
              className="mt-1 w-full rounded-lg border border-sky-200 bg-white px-3 py-2 outline-none ring-sky-400 focus:ring"
            >
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </select>
          </label>
          <input type="hidden" name="page" value="1" />
          <button
            type="submit"
            className="soft-button self-end rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white"
          >
            Apply Filter
          </button>
          <a
            href={exportHref}
            className="self-end rounded-full border border-sky-300 px-4 py-2 text-center text-sm font-semibold text-sky-700"
          >
            Export CSV
          </a>
        </form>
        <div className="mt-3 flex flex-wrap gap-2">
          <a href={todayPresetHref} className="rounded-full border border-sky-300 px-3 py-1.5 text-xs font-semibold text-sky-700">
            Today
          </a>
          <a href={weekPresetHref} className="rounded-full border border-sky-300 px-3 py-1.5 text-xs font-semibold text-sky-700">
            Last 7 Days
          </a>
          <a href={monthPresetHref} className="rounded-full border border-sky-300 px-3 py-1.5 text-xs font-semibold text-sky-700">
            Last 30 Days
          </a>
          <a href={clearPresetHref} className="rounded-full border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-600">
            Clear Dates
          </a>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-sky-100 bg-white p-4">
            <p className="text-sm text-slate-500">Filtered Order Count (All Pages)</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900">{summary.count}</p>
          </div>
          <div className="rounded-xl border border-sky-100 bg-white p-4">
            <p className="text-sm text-slate-500">Filtered Revenue (minor units, all pages)</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900">{summary.revenueMinor}</p>
          </div>
          <div className="rounded-xl border border-sky-100 bg-white p-4 sm:col-span-2">
            <p className="text-sm text-slate-500">Average Order Value (minor units, all pages)</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900">{summary.averageMinor}</p>
          </div>
        </div>

        <div className="mt-5">
          <AdminOrdersTable orders={orders} formatAmount={formatAmount} />
        </div>
        <div className="mt-4 flex items-center justify-between">
          <a
            href={`/admin/orders?${baseParams}&page=${prevPage}`}
            aria-disabled={page <= 1}
            className={`rounded-full border px-4 py-2 text-sm font-semibold ${page <= 1 ? "pointer-events-none border-slate-200 text-slate-400" : "border-sky-300 text-sky-700"}`}
          >
            Previous
          </a>
          <p className="text-sm text-slate-600">
            Page {page} / {totalPages} ({pageSize} rows per page)
          </p>
          <a
            href={`/admin/orders?${baseParams}&page=${nextPage}`}
            aria-disabled={page >= totalPages}
            className={`rounded-full border px-4 py-2 text-sm font-semibold ${page >= totalPages ? "pointer-events-none border-slate-200 text-slate-400" : "border-sky-300 text-sky-700"}`}
          >
            Next
          </a>
        </div>
      </div>
    </div>
  );
}
