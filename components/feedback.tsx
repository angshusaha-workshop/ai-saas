import { Loader2 } from "lucide-react";

export function Empty({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center p-20">
      <p className="text-center text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

export function Loader() {
  return (
    <div className="flex items-center justify-center gap-x-2 p-8 text-sm text-muted-foreground">
      <Loader2 className="h-6 w-6 animate-spin" />
      Thinking...
    </div>
  );
}