"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Download, ImageIcon } from "lucide-react";

import Heading from "@/components/heading";
import PromptForm from "@/components/prompt-form";
import { Empty, Loader } from "@/components/feedback";
import { Button } from "@/components/ui/button";
import { ApiError, postJson } from "@/lib/api-client";

export default function ImagePage() {
  const router = useRouter();
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (prompt: string) => {
    setLoading(true);
    setError("");
    setImage("");
    try {
      const data = await postJson<{ image: string }>("/api/image", { prompt });
      setImage(data.image);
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
        title="Image Generation"
        description="Turn your prompt into an image."
        icon={ImageIcon}
        iconColor="text-pink-700"
      />
      <div className="px-4 lg:px-8">
        <PromptForm
          placeholder="A picture of a horse in Swiss alps"
          loading={loading}
          onSubmit={onSubmit}
        />
        {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
        <div className="mt-8">
          {loading && <Loader />}
          {!image && !loading && <Empty label="No images generated." />}
          {image && (
            <div className="max-w-sm overflow-hidden rounded-lg border">
              <img src={image} alt="Generated" className="w-full" />
              <div className="p-2">
                <Button variant="secondary" className="w-full" asChild>
                  <a href={image} download="generated.png">
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </a>
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}