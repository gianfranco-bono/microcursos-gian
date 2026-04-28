import { Flame } from "lucide-react";
import { cn } from "@/lib/utils";

export function StreakBadge({ streak }: { streak: number }) {
  if (streak === 0) return null;
  return (
    <div className={cn(
      "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-bold",
      streak >= 7 ? "bg-orange-500 text-white" : "bg-orange-100 text-orange-600"
    )}>
      <Flame className="w-4 h-4" />
      <span>{streak}</span>
    </div>
  );
}
