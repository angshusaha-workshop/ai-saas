import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeadingProps {
  title: string;
  description: string;
  icon: LucideIcon;
  iconColor?: string;
}

export default function Heading({
  title,
  description,
  icon: Icon,
  iconColor,
}: HeadingProps) {
  return (
    <div className="mb-8 flex items-center gap-x-3 px-4 lg:px-8">
      <div className="w-fit rounded-md bg-gray-100 p-2">
        <Icon className={cn("h-10 w-10", iconColor)} />
      </div>
      <div>
        <h2 className="text-3xl font-bold">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}