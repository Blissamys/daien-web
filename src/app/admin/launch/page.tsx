import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getLaunchReadinessItems, getLaunchReadinessSummary } from "@/lib/launch-readiness";
import { pingDatabase } from "@/lib/order-store";

const fixGuide: Record<string, string> = {
  STRIPE_SECRET_KEY: "Vercel -> Project Settings -> Environment Variables, add your Stripe live secret key.",
  STRIPE_PRICE_STANDARD: "Stripe Dashboard -> Product Catalog -> Standard Set price -> copy Price ID and add in Vercel env.",
  STRIPE_PRICE_CARE_PLUS: "Stripe Dashboard -> Product Catalog -> Care Plus price -> copy Price ID and add in Vercel env.",
  STRIPE_WEBHOOK_SECRET: "Stripe Dashboard -> Developers -> Webhooks -> endpoint /api/stripe/webhook -> copy signing secret.",
  DATABASE_URL: "Create/connect Neon Postgres, then set DATABASE_URL in Vercel env.",
  RESEND_API_KEY: "Resend dashboard -> API Keys -> create key -> add RESEND_API_KEY in Vercel env.",
  RESEND_FROM_EMAIL: "Resend verified domain sender, set RESEND_FROM_EMAIL (e.g. Orders <orders@yourdomain.com>).",
  ADMIN_DASHBOARD_PASSWORD: "Set strong ADMIN_DASHBOARD_PASSWORD in Vercel env for /admin login protection.",
  ORDER_NOTIFICATION_EMAIL: "Optional: set internal recipient email for order alerts.",
  DATABASE_CONNECTION: "Check DATABASE_URL validity, DB firewall/network, and redeploy after env updates."
};

export default async function AdminLaunchPage() {
  const authed = await isAdminAuthenticated();
  if (!authed) redirect("/admin/login");

  const items = getLaunchReadinessItems();
  const dbOk = await pingDatabase();
  const dbItem = {
    key: "DATABASE_CONNECTION",
    label: "Database connection",
    ok: dbOk,
    note: dbOk ? "Reachable" : "Not reachable"
  };
  const allItems = [...items, dbItem];
  const summary = getLaunchReadinessSummary(allItems);
  const missingRequired = allItems.filter(
    (item) => !item.ok && item.key !== "ORDER_NOTIFICATION_EMAIL"
  );
  const optionalMissing = allItems.filter(
    (item) => !item.ok && item.key === "ORDER_NOTIFICATION_EMAIL"
  );
  const checkedAt = new Date().toISOString();

  return (
    <div className="Daneenon-container pb-12 pt-6">
      <div className="section-card p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Launch Readiness</h1>
            <p className="text-sm text-slate-600">
              Passed {summary.passCount} / {summary.total} checks
            </p>
          </div>
          <Link
            href="/admin/orders"
            className="rounded-full border border-sky-300 px-4 py-2 text-sm font-semibold text-sky-700"
          >
            Back to Orders
          </Link>
        </div>

        <div className="mt-4 rounded-xl border border-sky-100 bg-sky-50/40 p-4">
          <p className={`text-sm font-semibold ${summary.allRequiredReady ? "text-emerald-700" : "text-amber-700"}`}>
            {summary.allRequiredReady
              ? "Core required checks are ready for launch."
              : "Some required checks are missing. Complete them before production launch."}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            API endpoint version of this report: <code>/api/health</code>
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Checked at (UTC): <code>{checkedAt}</code>
          </p>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-sky-100 bg-white p-4">
            <p className="text-sm text-slate-500">Required Missing</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900">{missingRequired.length}</p>
          </div>
          <div className="rounded-xl border border-sky-100 bg-white p-4">
            <p className="text-sm text-slate-500">Optional Missing</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900">{optionalMissing.length}</p>
          </div>
          <div className="rounded-xl border border-sky-100 bg-white p-4">
            <p className="text-sm text-slate-500">Launch Decision</p>
            <p
              className={`mt-1 text-2xl font-semibold ${
                summary.allRequiredReady ? "text-emerald-700" : "text-amber-700"
              }`}
            >
              {summary.allRequiredReady ? "READY" : "HOLD"}
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-sky-100 bg-white p-4">
          <h2 className="text-base font-semibold text-slate-900">Production Go-Live Checklist</h2>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-slate-600">
            <li>Open Vercel project and fill all required environment variables shown below.</li>
            <li>In Stripe Webhooks, verify endpoint points to <code>/api/stripe/webhook</code>.</li>
            <li>Deploy latest commit and wait for successful build.</li>
            <li>Run one real flow: product page -&gt; Stripe checkout -&gt; paid order callback.</li>
            <li>Confirm order appears in <code>/admin/orders</code> and email notifications are sent.</li>
            <li>Bind production domain and verify HTTPS is active.</li>
          </ol>
        </div>

        {missingRequired.length > 0 ? (
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <h2 className="text-base font-semibold text-amber-800">Required Fixes Before Launch</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-amber-800">
              {missingRequired.map((item) => (
                <li key={item.key}>
                  <span className="font-semibold">{item.key}:</span>{" "}
                  {fixGuide[item.key] ?? "Configure this item and redeploy."}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {optionalMissing.length > 0 ? (
          <div className="mt-4 rounded-xl border border-sky-100 bg-white p-4">
            <h2 className="text-base font-semibold text-slate-900">Optional Improvements</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
              {optionalMissing.map((item) => (
                <li key={item.key}>
                  <span className="font-semibold">{item.key}:</span>{" "}
                  {fixGuide[item.key] ?? "Optional configuration."}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-5 overflow-x-auto rounded-xl border border-sky-100">
          <table className="min-w-full bg-white text-left text-sm">
            <thead className="bg-sky-50 text-slate-700">
              <tr>
                <th className="px-4 py-3 font-semibold">Check</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Note</th>
              </tr>
            </thead>
            <tbody>
              {allItems.map((item) => (
                <tr key={item.key} className="border-t border-sky-50">
                  <td className="px-4 py-3 text-slate-700">{item.label}</td>
                  <td className={`px-4 py-3 font-semibold ${item.ok ? "text-emerald-700" : "text-amber-700"}`}>
                    {item.ok ? "PASS" : "PENDING"}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{item.note ?? "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
