"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { VideoIcon } from "lucide-react";

import Heading from "@/components/heading";
import PromptForm from "@/components/prompt-form";
import { Empty, Loader } from "@/components/feedback";
import { ApiError, postJson } from "@/lib/api-client";

export default function VideoPage() {
  const router = useRouter();
  const [video, setVideo] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (prompt: string) => {
    setLoading(true);
    setError("");
    setVideo("");
    try {
      const data = await postJson<{ video: string }>("/api/video", { prompt });
      setVideo(data.video);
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
        title="Video Generation"
        description="Turn your prompt into video."
        icon={VideoIcon}
        iconColor="text-orange-700"
      />
      <div className="px-4 lg:px-8">
        <PromptForm
          placeholder="Clown fish swimming around a coral reef"
          loading={loading}
          onSubmit={onSubmit}
        />
        {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
        <div className="mt-8">
          {loading && <Loader />}
          {!video && !loading && <Empty label="No video generated." />}
          {video && (
            <video
              controls
              className="aspect-video w-full rounded-lg border bg-black"
              src={video}
            />
          )}
        </div>
      </div>
    </div>
  );
}