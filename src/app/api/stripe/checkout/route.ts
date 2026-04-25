import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

const stripe = stripeSecretKey
  ? new Stripe(stripeSecretKey, {
      apiVersion: "2026-04-22.dahlia"
    })
  : null;

const priceMap: Record<string, string | undefined> = {
  standard: process.env.STRIPE_PRICE_STANDARD,
  "care-plus": process.env.STRIPE_PRICE_CARE_PLUS
};

export async function POST(request: NextRequest) {
  try {
    if (!stripe) {
      return NextResponse.json(
        { error: "Stripe is not configured. Missing STRIPE_SECRET_KEY." },
        { status: 500 }
      );
    }

    const body = (await request.json()) as { variantId?: string };
    const variantId = body.variantId ?? "standard";
    const priceId = priceMap[variantId];

    if (!priceId) {
      return NextResponse.json(
        { error: "No Stripe Price ID found for selected specification." },
        { status: 400 }
      );
    }

    const origin = request.nextUrl.origin;
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          price: priceId,
          quantity: 1
        }
      ],
      success_url: `${origin}/product?checkout=success`,
      cancel_url: `${origin}/product?checkout=cancel`,
      billing_address_collection: "required",
      allow_promotion_codes: true
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout creation error:", error);
    return NextResponse.json({ error: "Unable to create checkout session." }, { status: 500 });
  }
}
