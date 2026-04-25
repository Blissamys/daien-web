import { headers } from "next/headers";
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { sendOrderEmails } from "@/lib/email";
import { savePaidOrder } from "@/lib/order-store";

export const runtime = "nodejs";

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const stripeWebhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

const stripe = stripeSecretKey
  ? new Stripe(stripeSecretKey, {
      apiVersion: "2026-04-22.dahlia"
    })
  : null;

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  const record = {
    checkoutSessionId: session.id,
    customerEmail: session.customer_details?.email ?? null,
    amountTotal: session.amount_total ?? null,
    currency: session.currency ?? null,
    createdAt: new Date().toISOString()
  };

  const saveResult = await savePaidOrder(record);
  if (saveResult === "exists") return;
  await sendOrderEmails(record);
  console.log("Paid order processed:", { checkoutSessionId: record.checkoutSessionId, saveResult });
}

export async function POST(request: Request) {
  try {
    if (!stripe || !stripeWebhookSecret) {
      return NextResponse.json(
        { error: "Stripe webhook is not configured." },
        { status: 500 }
      );
    }

    const body = await request.text();
    const signature = (await headers()).get("stripe-signature");
    if (!signature) {
      return NextResponse.json({ error: "Missing Stripe signature header." }, { status: 400 });
    }

    const event = stripe.webhooks.constructEvent(body, signature, stripeWebhookSecret);

    switch (event.type) {
      case "checkout.session.completed": {
        await handleCheckoutCompleted(event.data.object as Stripe.Checkout.Session);
        break;
      }
      default:
        break;
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Stripe webhook error:", error);
    return NextResponse.json({ error: "Webhook handler failed." }, { status: 400 });
  }
}

export async function GET() {
  return NextResponse.json({
    status: "ok",
    note: "Stripe webhook endpoint is active. Send Stripe events via POST."
  });
}
