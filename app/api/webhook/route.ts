import { headers } from "next/headers";
import { NextResponse } from "next/server";
import Stripe from "stripe";

import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

export async function POST(req: Request) {
  const body = await req.text();
  const signature = (await headers()).get("stripe-signature");
  if (!signature) return new NextResponse("Missing signature", { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (error) {
    console.error("[WEBHOOK_SIGNATURE_ERROR]", error);
    return new NextResponse("Webhook Error", { status: 400 });
  }

  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      const userId = session.metadata?.userId;
      if (!userId || !session.subscription) {
        return new NextResponse("User id is required", { status: 400 });
      }

      const subscription = await stripe.subscriptions.retrieve(
        session.subscription as string
      );
      const item = subscription.items.data[0];

      const data = {
        stripeSubscriptionId: subscription.id,
        stripeCustomerId: subscription.customer as string,
        stripePriceId: item.price.id,
        stripeCurrentPeriodEnd: new Date(item.current_period_end * 1000),
      };

      await prisma.userSubscription.upsert({
        where: { userId },
        create: { userId, ...data },
        update: data,
      });
    }

    if (event.type === "customer.subscription.updated") {
      const subscription = event.data.object as Stripe.Subscription;
      const item = subscription.items.data[0];

      await prisma.userSubscription.updateMany({
        where: { stripeSubscriptionId: subscription.id },
        data: {
          stripePriceId: item.price.id,
          stripeCurrentPeriodEnd: new Date(item.current_period_end * 1000),
        },
      });
    }

    if (event.type === "customer.subscription.deleted") {
      const subscription = event.data.object as Stripe.Subscription;

      await prisma.userSubscription.updateMany({
        where: { stripeSubscriptionId: subscription.id },
        data: { stripeSubscriptionId: null, stripeCurrentPeriodEnd: null },
      });
    }
  } catch (error) {
    console.error("[WEBHOOK_HANDLER_ERROR]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }

  return new NextResponse(null, { status: 200 });
}