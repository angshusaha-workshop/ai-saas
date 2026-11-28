import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import OpenAI from "openai";

import { checkApiLimit, increaseApiLimit } from "@/lib/api-limit";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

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

    const response = await openai.images.generate({
      model: process.env.OPENAI_IMAGE_MODEL ?? "gpt-image-1-mini",
      prompt,
      n: 1,
      size: "1024x1024",
      quality: "low",
    });

    const b64 = response.data?.[0]?.b64_json;
    if (!b64) return new NextResponse("No image returned", { status: 502 });

    await increaseApiLimit();

    return NextResponse.json({ image: `data:image/png;base64,${b64}` });
  } catch (error) {
    console.error("[IMAGE_ERROR]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}