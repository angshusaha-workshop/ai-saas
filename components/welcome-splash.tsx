"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";

const LINES = [
  { text: "Welcome to", className: "text-3xl font-semibold text-white md:text-5xl" },
  { text: "AI Platform", className: "text-5xl font-extrabold text-purple-400 md:text-7xl lg:text-8xl" },
];

const OFFSETS = LINES.map((_, i) =>
  LINES.slice(0, i).reduce((sum, line) => sum + line.text.length, 0)
);

export default function WelcomeSplash({
  children,
}: {
  children: React.ReactNode;
}) {
  const [phase, setPhase] = useState<"splash" | "leaving" | "done">("splash");

  useEffect(() => {
    const leave = setTimeout(() => setPhase("leaving"), 3200);
    const done = setTimeout(() => setPhase("done"), 3900);
    return () => {
      clearTimeout(leave);
      clearTimeout(done);
    };
  }, []);

  return (
    <>
      <style>{`
        @keyframes welcome-letter-in {
          from { opacity: 0; transform: translateY(28px) scale(0.85); filter: blur(8px); }
          to { opacity: 1; transform: none; filter: blur(0); }
        }
        @keyframes welcome-fade-in {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: none; }
        }
        .welcome-letter {
          opacity: 0;
          animation: welcome-letter-in 600ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .welcome-fade {
          opacity: 0;
          animation: welcome-fade-in 700ms ease forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .welcome-letter, .welcome-fade { animation: none; opacity: 1; }
        }
      `}</style>

      {phase !== "done" && (
        <div
          onClick={() => setPhase("done")}
          className={cn(
            "fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center bg-[#111827] px-4 text-center transition-opacity duration-700",
            phase === "leaving" ? "opacity-0" : "opacity-100"
          )}
        >
          <Sparkles className="welcome-fade mb-6 h-14 w-14 text-purple-400 md:h-20 md:w-20" />

          {LINES.map((line, li) => (
            <div key={line.text} className={cn("flex justify-center", line.className)}>
              {line.text.split("").map((char, ci) => (
                <span
                  key={ci}
                  className="welcome-letter inline-block"
                  style={{ animationDelay: `${400 + (OFFSETS[li] + ci) * 70}ms` }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </div>
          ))}

          <p
            className="welcome-fade mt-8 text-sm text-zinc-400 md:text-lg"
            style={{ animationDelay: "2300ms" }}
          >
            Sign in to continue
          </p>
          <p
            className="welcome-fade mt-2 text-xs text-zinc-600"
            style={{ animationDelay: "2600ms" }}
          >
            Click anywhere to skip
          </p>
        </div>
      )}

      {children}
    </>
  );
}