import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { getUserSession } from "@/lib/server";

export async function POST() {
  const userSession = await getUserSession();
  const user = userSession?.user;

  if (!user) {
    return NextResponse.json(
      { message: "Please sign in first." },
      { status: 401 },
    );
  }


  if (user.isBlocked) {
    return NextResponse.json(
      { message: "Your account has been blocked." },
      { status: 403 },
    );
  }


  if (user.role !== "vendor") {
    return NextResponse.json(
      { message: "Only vendors can upgrade." },
      { status: 403 },
    );
  }

  if (user.subscriptionPlan === "premium") {
    return NextResponse.json(
      { message: "You are already on Premium." },
      { status: 400 },
    );
  }

  const origin = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  try {
    const checkoutSession = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: [{ price: process.env.STRIPE_PRICE_ID!, quantity: 1 }],
      customer_email: user.email,
      client_reference_id: user.id,
      metadata: { userId: user.id },
      subscription_data: { metadata: { userId: user.id } },
      success_url: `${origin}/vendor/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/vendor/payment/cancel`,
    });

    return NextResponse.json({ url: checkoutSession.url });
  } catch (error) {
    console.error("Create Checkout Session Error:", error);
    return NextResponse.json(
      { message: "Failed to start checkout." },
      { status: 500 },
    );
  }
}
