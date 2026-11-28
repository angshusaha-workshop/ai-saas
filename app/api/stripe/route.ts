import { auth, currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

const settingsUrl = `${process.env.NEXT_PUBLIC_APP_URL}/settings`;

export async function POST() {
  try {
    const { userId } = await auth();
    const user = await currentUser();
    if (!userId || !user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const existing = await prisma.userSubscription.findUnique({
      where: { userId },
    });

    if (existing?.stripeCustomerId) {
      const portal = await stripe.billingPortal.sessions.create({
        customer: existing.stripeCustomerId,
        return_url: settingsUrl,
      });
      return NextResponse.json({ url: portal.url });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      success_url: settingsUrl,
      cancel_url: settingsUrl,
      billing_address_collection: "auto",
      customer_email: user.emailAddresses[0]?.emailAddress,
      line_items: [{ price: process.env.STRIPE_PRICE_ID!, quantity: 1 }],
      metadata: { userId },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("[STRIPE_ERROR]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}