import { cn } from "../../lib/utils";

type Status = "Pending" | "In Progress" | "Completed" | "Cancelled";

const statusConfig: Record<Status, { bg: string; dot: string }> = {
  Pending: { bg: "bg-amber-50 text-amber-700", dot: "bg-amber-400" },
  "In Progress": { bg: "bg-blue-50 text-blue-700", dot: "bg-blue-400" },
  Completed: { bg: "bg-emerald-50 text-emerald-700", dot: "bg-emerald-400" },
  Cancelled: { bg: "bg-rose-50 text-rose-700", dot: "bg-rose-400" },
};

export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  const config = statusConfig[status];

  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap",
      config.bg,
      className
    )}>
      <span className={cn("w-1.5 h-1.5 rounded-full", config.dot)} />
      {status}
    </span>
  );
}
