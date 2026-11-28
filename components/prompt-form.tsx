"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface PromptFormProps {
  placeholder: string;
  loading: boolean;
  onSubmit: (prompt: string) => void | Promise<void>;
}

export default function PromptForm({
  placeholder,
  loading,
  onSubmit,
}: PromptFormProps) {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const value = prompt.trim();
    if (!value || loading) return;
    setPrompt("");
    await onSubmit(value);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-12 gap-2 rounded-lg border p-4 px-3 focus-within:shadow-sm md:px-6"
    >
      <Input
        className="col-span-12 lg:col-span-10"
        disabled={loading}
        placeholder={placeholder}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />
      <Button className="col-span-12 w-full lg:col-span-2" disabled={loading}>
        Generate
      </Button>
    </form>
  );
}