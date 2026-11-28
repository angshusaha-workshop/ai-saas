import { auth } from "@clerk/nextjs/server";

import { prisma } from "@/lib/prisma";

const DAY_IN_MS = 86_400_000;

export async function checkSubscription() {
  const { userId } = await auth();
  if (!userId) return false;

  const sub = await prisma.userSubscription.findUnique({ where: { userId } });
  if (!sub?.stripeSubscriptionId || !sub.stripeCurrentPeriodEnd) return false;

  return sub.stripeCurrentPeriodEnd.getTime() + DAY_IN_MS > Date.now();
}