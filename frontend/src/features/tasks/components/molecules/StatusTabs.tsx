import { useId } from "react";
import { TASK_STATUSES } from "../../types/task";
import type { TaskStatus } from "../../types/task";
import { STATUS_LABELS } from "../../utils/labels";
import { ColumnsIcon } from "../atoms/icons";
import { StatusIcon } from "../atoms/StatusIcon";

type Props = {
  value: TaskStatus | null;
  // null pendant le chargement, pour éviter d'afficher des 0
  counts: Record<TaskStatus, number> | null;
  onChange: (status: TaskStatus | null) => void;
};

// de vrais radios : les flèches du clavier et les lecteurs d'écran marchent tout seuls
export function StatusTabs({ value, counts, onChange }: Props) {
  const name = useId();

  return (
    <fieldset className="flex max-w-full min-w-0 gap-0.5 overflow-x-auto rounded-[10px] bg-surface p-[3px] [scrollbar-width:none]">
      <legend className="sr-only">Filtrer par statut</legend>
      {[null, ...TASK_STATUSES].map((status) => (
        <label key={status ?? "ALL"} className="shrink-0 cursor-pointer">
          <input
            type="radio"
            name={name}
            className="peer sr-only"
            checked={value === status}
            onChange={() => onChange(status)}
          />
          <span className="flex h-[26px] items-center gap-1.5 rounded-[7px] px-2 text-[13px] font-medium whitespace-nowrap text-muted transition-colors sm:px-2.5 duration-150 peer-checked:bg-canvas peer-checked:text-ink peer-checked:shadow-card peer-focus-visible:outline-2 peer-focus-visible:outline-offset-1 peer-focus-visible:outline-lime-ink hover:text-ink pointer-coarse:h-9">
            {status ? (
              <StatusIcon status={status} />
            ) : (
              <ColumnsIcon className="size-3.5" />
            )}
            {status ? STATUS_LABELS[status] : "Tous"}
            {/* déjà en tête de colonne, donc masqué sur mobile */}
            <span
              aria-hidden
              className="hidden text-xs font-normal text-muted tabular-nums sm:inline"
            >
              {counts &&
                (status
                  ? counts[status]
                  : TASK_STATUSES.reduce(
                      (sum, value) => sum + counts[value],
                      0,
                    ))}
            </span>
          </span>
        </label>
      ))}
    </fieldset>
  );
}
