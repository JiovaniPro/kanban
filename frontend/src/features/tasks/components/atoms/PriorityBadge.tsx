import type { TaskPriority } from "../../types/task";
import { PRIORITY_LABELS } from "../../utils/labels";

const LEVELS: Record<TaskPriority, number> = { LOW: 1, MEDIUM: 2, HIGH: 3 };

// trois barres, autant de pleines que le niveau de priorité
export function PriorityIcon({ priority }: { priority: TaskPriority }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 12 12"
      className="size-3 shrink-0"
      fill="currentColor"
    >
      {[0, 1, 2].map((bar) => (
        <rect
          key={bar}
          x={bar * 4.5}
          y={8 - bar * 3.5}
          width="3"
          height={4 + bar * 3.5}
          rx="0.75"
          opacity={bar < LEVELS[priority] ? 1 : 0.25}
        />
      ))}
    </svg>
  );
}

// priorité de la tâche, en rouge quand elle est haute
export function PriorityBadge({ priority }: { priority: TaskPriority }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 text-xs leading-5 font-medium ${priority === "HIGH" ? "text-high" : "text-muted"}`}
    >
      <PriorityIcon priority={priority} />
      {PRIORITY_LABELS[priority]}
    </span>
  );
}
