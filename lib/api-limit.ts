import { auth } from "@clerk/nextjs/server";

import { MAX_FREE_COUNTS } from "@/constants";
import { prisma } from "@/lib/prisma";
import { checkSubscription } from "@/lib/subscription";

export async function increaseApiLimit() {
  const { userId } = await auth();
  if (!userId) return;
  if (await checkSubscription()) return;

  await prisma.userApiLimit.upsert({
    where: { userId },
    update: { count: { increment: 1 } },
    create: { userId, count: 1 },
  });
}

export async function checkApiLimit() {
  const { userId } = await auth();
  if (!userId) return false;
  if (await checkSubscription()) return true;

  const record = await prisma.userApiLimit.findUnique({ where: { userId } });
  return !record || record.count < MAX_FREE_COUNTS;
}

export async function getApiLimitCount() {
  const { userId } = await auth();
  if (!userId) return 0;

  const record = await prisma.userApiLimit.findUnique({ where: { userId } });
  return record?.count ?? 0;
}