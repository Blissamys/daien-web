import crypto from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "Daneenon_admin_auth";

function sha256(value: string): string {
  return crypto.createHash("sha256").update(value).digest("hex");
}

export function hashAdminPassword(value: string): string {
  return sha256(value);
}

export function getExpectedToken() {
  const password = process.env.ADMIN_DASHBOARD_PASSWORD;
  if (!password) return null;
  return hashAdminPassword(password);
}

export async function isAdminAuthenticated() {
  const expected = getExpectedToken();
  if (!expected) return false;
  const store = await cookies();
  const actual = store.get(COOKIE_NAME)?.value;
  return actual === expected;
}

export function getAdminCookieName() {
  return COOKIE_NAME;
}
