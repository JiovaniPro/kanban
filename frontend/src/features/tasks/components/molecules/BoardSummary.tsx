import { TASK_STATUSES } from "../../types/task";
import type { TaskStatus } from "../../types/task";
import { CheckIcon } from "../atoms/icons";

const SEGMENTS: Record<TaskStatus, string> = {
  TODO: "bg-line-strong",
  IN_PROGRESS: "bg-progress",
  DONE: "bg-lime",
};

// avancement : une barre par statut et le nombre de tâches terminées
export function BoardSummary({
  totals,
}: {
  totals: Record<TaskStatus, number>;
}) {
  const total = TASK_STATUSES.reduce((sum, status) => sum + totals[status], 0);
  const done = totals.DONE;

  return (
    <div className="flex items-center gap-3">
      <div
        aria-hidden
        className="flex h-1.5 w-36 gap-0.5 overflow-hidden rounded-full"
      >
        {TASK_STATUSES.map((status) => (
          <span
            key={status}
            style={{ flexGrow: totals[status] }}
            className={`h-full rounded-full transition-[flex-grow] duration-500 ease-snap motion-reduce:transition-none ${SEGMENTS[status]}`}
          />
        ))}
      </div>
      <p className="flex items-center gap-1.5 text-[13px] text-muted tabular-nums">
        {done === total ? (
          <>
            <CheckIcon className="size-3.5 text-lime-ink" strokeWidth={2} />
            <span className="font-medium text-ink">Tout est terminé</span>
          </>
        ) : (
          <span>
            <span className="font-semibold text-ink">{done}</span> sur {total}{" "}
            {done > 1 ? "terminées" : "terminée"}
          </span>
        )}
      </p>
    </div>
  );
}
