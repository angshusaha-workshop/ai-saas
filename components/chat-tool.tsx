"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";

import { cn } from "@/lib/utils";
import { ApiError, postJson } from "@/lib/api-client";
import PromptForm from "@/components/prompt-form";
import { Empty, Loader } from "@/components/feedback";

type Message = { role: "user" | "assistant"; content: string };

interface ChatToolProps {
  endpoint: string;
  placeholder: string;
  emptyLabel: string;
}

export default function ChatTool({
  endpoint,
  placeholder,
  emptyLabel,
}: ChatToolProps) {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (prompt: string) => {
    const next: Message[] = [...messages, { role: "user", content: prompt }];
    setMessages(next);
    setLoading(true);
    setError("");
    try {
      const reply = await postJson<Message>(endpoint, { messages: next });
      setMessages([...next, { role: "assistant", content: reply.content }]);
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
      <PromptForm placeholder={placeholder} loading={loading} onSubmit={onSubmit} />
      {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
      <div className="mt-4 space-y-4">
        {loading && <Loader />}
        {messages.length === 0 && !loading && <Empty label={emptyLabel} />}
        {messages.map((m, i) => (
          <div
            key={i}
            className={cn(
              "w-full rounded-lg p-6 text-sm",
              m.role === "user" ? "border bg-white" : "bg-muted"
            )}
          >
            <ReactMarkdown
              components={{
                pre: ({ children }) => (
                  <div className="my-2 w-full overflow-auto rounded-lg bg-black/10 p-2">
                    <pre>{children}</pre>
                  </div>
                ),
                code: ({ children, className }) => (
                  <code className={cn("rounded bg-black/10 px-1", className)}>
                    {children}
                  </code>
                ),
              }}
            >
              {m.content}
            </ReactMarkdown>
          </div>
        ))}
      </div>
    </div>
  );
}