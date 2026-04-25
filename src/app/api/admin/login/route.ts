import { NextResponse } from "next/server";
import {
  getAdminCookieName,
  getExpectedToken,
  hashAdminPassword
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  const expectedToken = getExpectedToken();
  if (!expectedToken) {
    return NextResponse.json(
      { error: "ADMIN_DASHBOARD_PASSWORD is not configured." },
      { status: 500 }
    );
  }

  const body = (await request.json()) as { password?: string };
  if (!body.password) {
    return NextResponse.json({ error: "Password is required." }, { status: 400 });
  }

  const isValid = expectedToken === hashAdminPassword(body.password);

  if (!isValid) {
    return NextResponse.json({ error: "Invalid password." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: getAdminCookieName(),
    value: expectedToken,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12
  });
  return response;
}
