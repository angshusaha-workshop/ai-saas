import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

import { checkApiLimit, increaseApiLimit } from "@/lib/api-limit";
import { runModel } from "@/lib/replicate";

export const maxDuration = 300;

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) return new NextResponse("Unauthorized", { status: 401 });

    const freeTrial = await checkApiLimit();
    if (!freeTrial) {
      return new NextResponse("Free trial has expired.", { status: 403 });
    }

    const { prompt } = await req.json();
    if (!prompt) return new NextResponse("Prompt is required", { status: 400 });

    const model = process.env.REPLICATE_VIDEO_MODEL;
    if (!model) return new NextResponse("Video model not set", { status: 500 });

    const video = await runModel(model, { prompt });

    await increaseApiLimit();

    return NextResponse.json({ video });
  } catch (error) {
    console.error("[VIDEO_ERROR]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}