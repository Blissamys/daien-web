export type ReadinessItem = {
  key: string;
  label: string;
  ok: boolean;
  note?: string;
};

export function getLaunchReadinessItems(): ReadinessItem[] {
  const env = process.env;
  const required = [
    ["STRIPE_SECRET_KEY", env.STRIPE_SECRET_KEY],
    ["STRIPE_PRICE_STANDARD", env.STRIPE_PRICE_STANDARD],
    ["STRIPE_PRICE_CARE_PLUS", env.STRIPE_PRICE_CARE_PLUS],
    ["STRIPE_WEBHOOK_SECRET", env.STRIPE_WEBHOOK_SECRET],
    ["DATABASE_URL", env.DATABASE_URL],
    ["RESEND_API_KEY", env.RESEND_API_KEY],
    ["RESEND_FROM_EMAIL", env.RESEND_FROM_EMAIL],
    ["ADMIN_DASHBOARD_PASSWORD", env.ADMIN_DASHBOARD_PASSWORD]
  ] as const;

  const envItems: ReadinessItem[] = required.map(([key, value]) => ({
    key,
    label: `Env: ${key}`,
    ok: Boolean(value),
    note: value ? "Configured" : "Missing"
  }));

  const optionalAdminEmail: ReadinessItem = {
    key: "ORDER_NOTIFICATION_EMAIL",
    label: "Env: ORDER_NOTIFICATION_EMAIL",
    ok: Boolean(env.ORDER_NOTIFICATION_EMAIL),
    note: env.ORDER_NOTIFICATION_EMAIL ? "Configured" : "Optional but recommended"
  };

  return [...envItems, optionalAdminEmail];
}

export function getLaunchReadinessSummary(items: ReadinessItem[]) {
  const passCount = items.filter((item) => item.ok).length;
  return {
    passCount,
    total: items.length,
    allRequiredReady: items
      .filter((item) => item.key !== "ORDER_NOTIFICATION_EMAIL")
      .every((item) => item.ok)
  };
}
