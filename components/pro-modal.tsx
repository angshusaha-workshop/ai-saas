"use client";

import { useState } from "react";
import { Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { tools } from "@/constants";
import { useProModal } from "@/hooks/use-pro-modal";
import { postJson } from "@/lib/api-client";
import { cn } from "@/lib/utils";

export default function ProModal() {
  const { isOpen, onClose } = useProModal();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubscribe = async () => {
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
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-bold">
            Upgrade to Genius Pro
          </DialogTitle>
          <DialogDescription className="text-center">
            Your free generations are used up. Go Pro for unlimited use of all
            five tools.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2">
          {tools.map((tool) => (
            <Card
              key={tool.href}
              className="flex flex-row items-center gap-x-4 p-3"
            >
              <div className="w-fit rounded-md bg-gray-100 p-2">
                <tool.icon className={cn("h-6 w-6", tool.color)} />
              </div>
              <div className="text-sm font-semibold">{tool.label}</div>
            </Card>
          ))}
        </div>
        {error && <p className="text-center text-sm text-red-500">{error}</p>}
        <Button className="w-full" disabled={loading} onClick={onSubscribe}>
          Upgrade
          <Zap className="ml-2 h-4 w-4 fill-white" />
        </Button>
      </DialogContent>
    </Dialog>
  );
}