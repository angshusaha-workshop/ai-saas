"use client";

import { useState } from "react";
import { Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { postJson } from "@/lib/api-client";

export default function SubscriptionButton({ isPro = false }: { isPro?: boolean }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onClick = async () => {
    try {
      setLoading(true);
      setError("");
      const { url } = await postJson<{ url: string }>("/api/stripe", {});
      window.location.href = url;
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div>
      <Button variant={isPro ? "default" : "secondary"} disabled={loading} onClick={onClick}>
        {isPro ? "Manage Subscription" : "Upgrade"}
        {!isPro && <Zap className="ml-2 h-4 w-4 fill-white" />}
      </Button>
      {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
    </div>
  );
}