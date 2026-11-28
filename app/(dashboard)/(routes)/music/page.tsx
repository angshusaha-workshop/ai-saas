"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Music } from "lucide-react";

import Heading from "@/components/heading";
import PromptForm from "@/components/prompt-form";
import { Empty, Loader } from "@/components/feedback";
import { ApiError, postJson } from "@/lib/api-client";

export default function MusicPage() {
  const router = useRouter();
  const [audio, setAudio] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (prompt: string) => {
    setLoading(true);
    setError("");
    setAudio("");
    try {
      const data = await postJson<{ audio: string }>("/api/music", { prompt });
      setAudio(data.audio);
    } catch (e) {
      setError(
        e instanceof ApiError && e.status === 403
          ? "Free trial has expired."
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
      router.refresh();
    }
  };

  return (
    <div>
      <Heading
        title="Music Generation"
        description="Turn your prompt into music."
        icon={Music}
        iconColor="text-emerald-500"
      />
      <div className="px-4 lg:px-8">
        <PromptForm
          placeholder="Piano solo"
          loading={loading}
          onSubmit={onSubmit}
        />
        {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
        <div className="mt-8">
          {loading && <Loader />}
          {!audio && !loading && <Empty label="No music generated." />}
          {audio && (
            <audio controls className="w-full" src={audio} />
          )}
        </div>
      </div>
    </div>
  );
}