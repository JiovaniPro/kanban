import type { TaskPriority } from "../../types/task";
import { PRIORITY_LABELS } from "../../utils/labels";

const COLORS: Record<TaskPriority, string> = {
  LOW: "bg-zinc-100 text-zinc-700",
  MEDIUM: "bg-amber-100 text-amber-800",
  HIGH: "bg-red-100 text-red-800",
};

export function PriorityBadge({ priority }: { priority: TaskPriority }) {
  return (
    <span
      className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${COLORS[priority]}`}
    >
      {PRIORITY_LABELS[priority]}
    </span>
  );
}
