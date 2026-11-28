import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import {
  Code,
  ImageIcon,
  MessageSquare,
  Music,
  Sparkles,
  VideoIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const features = [
  {
    title: "Conversation",
    description: "Chat with a smart AI assistant about anything.",
    icon: MessageSquare,
    color: "text-violet-500",
  },
  {
    title: "Image Generation",
    description: "Turn a short prompt into a unique image.",
    icon: ImageIcon,
    color: "text-pink-700",
  },
  {
    title: "Video Generation",
    description: "Describe a scene and get a short video clip.",
    icon: VideoIcon,
    color: "text-orange-700",
  },
  {
    title: "Music Generation",
    description: "Create original music from a text description.",
    icon: Music,
    color: "text-emerald-500",
  },
  {
    title: "Code Generation",
    description: "Generate working code snippets in seconds.",
    icon: Code,
    color: "text-green-500",
  },
];

export default async function LandingPage() {
  const { userId } = await auth();

  return (
    <div className="min-h-screen bg-[#111827] text-white">
      <nav className="mx-auto flex max-w-screen-xl items-center justify-between p-4">
        <Link href="/" className="flex items-center">
          <Sparkles className="mr-2 h-8 w-8" />
          <span className="text-2xl font-bold">Genius</span>
        </Link>
        <Button
          asChild
          className="rounded-full bg-white text-black hover:bg-white/90"
        >
          <Link href={userId ? "/dashboard" : "/sign-in"}>
            {userId ? "Dashboard" : "Get Started"}
          </Link>
        </Button>
      </nav>

      <section className="mx-auto max-w-screen-xl space-y-5 px-4 py-24 text-center">
        <h1 className="text-4xl font-extrabold sm:text-5xl md:text-6xl lg:text-7xl">
          The Best AI Tool for{" "}
          <span className="bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
            Everything
          </span>
        </h1>
        <p className="text-sm font-light text-zinc-400 md:text-xl">
          Create content using AI 10x faster.
        </p>
        <div>
          <Button
            asChild
            className="rounded-full bg-gradient-to-r from-purple-500 to-pink-600 p-4 text-sm font-semibold text-white hover:opacity-90 md:p-6 md:text-lg"
          >
            <Link href={userId ? "/dashboard" : "/sign-up"}>
              Start Generating For Free
            </Link>
          </Button>
        </div>
        <p className="text-xs font-normal text-zinc-400 md:text-sm">
          No credit card required.
        </p>
      </section>

      <section className="mx-auto max-w-screen-xl px-4 pb-20">
        <h2 className="mb-10 text-center text-3xl font-extrabold">
          Five tools, one platform
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-lg bg-[#192339] p-6">
              <f.icon className={`mb-4 h-8 w-8 ${f.color}`} />
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 py-6 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} Genius. All rights reserved.
      </footer>
    </div>
  );
}