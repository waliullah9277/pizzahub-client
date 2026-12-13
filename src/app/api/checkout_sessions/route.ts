import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { getUserSession } from "@/lib/server";

export async function POST() {
  try {
    const userSession = await getUserSession();
    const user = userSession?.user;

    // Check authentication
    if (!user) {
      return NextResponse.json(
        { message: "Please sign in first." },
        { status: 401 },
      );
    }

    // Check blocked account
    if (user.isBlocked) {
      return NextResponse.json(
        { message: "Your account has been blocked." },
        { status: 403 },
      );
    }

    // Only vendors can upgrade
    if (user.role !== "vendor") {
      return NextResponse.json(
        { message: "Only vendors can upgrade." },
        { status: 403 },
      );
    }

    // Prevent duplicate Premium subscription
    if (user.subscriptionPlan === "premium") {
      return NextResponse.json(
        { message: "You are already on Premium." },
        { status: 400 },
      );
    }

    // Check Stripe Price ID
    const priceId = process.env.STRIPE_PRICE_ID;

    if (!priceId) {
      console.error("STRIPE_PRICE_ID is missing.");

      return NextResponse.json(
        { message: "Payment configuration is missing." },
        { status: 500 },
      );
    }

    const origin = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    // Create Stripe Checkout Session
    const checkoutSession = await stripe.checkout.sessions.create({
      mode: "subscription",

      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],

      customer_email: user.email,
      client_reference_id: user.id,

      // Checkout Session metadata
      metadata: {
        app: "PizzaHub",
        userId: user.id,
        plan: "premium",
      },

      // Subscription metadata
      subscription_data: {
        metadata: {
          app: "PizzaHub",
          userId: user.id,
          plan: "premium",
        },
      },

      success_url: `${origin}/vendor/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/vendor/payment/cancel`,
    });

    return NextResponse.json({
      url: checkoutSession.url,
    });
  } catch (error) {
    console.error("Create Checkout Session Error:", error);

    return NextResponse.json(
      { message: "Failed to start checkout." },
      { status: 500 },
    );
  }
}
