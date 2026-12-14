import { UserFilter } from "@/features/users/components/molecules/UserFilter";
import type { User } from "@/features/users/types/user";
import type { TaskFilters, TaskStatus } from "../../types/task";
import { Button } from "../atoms/Button";
import { SearchIcon, XIcon } from "../atoms/icons";
import { Kbd } from "../atoms/Kbd";
import { StatusTabs } from "./StatusTabs";

type Props = {
  filters: TaskFilters;
  users: User[];
  counts: Record<TaskStatus, number> | null;
  onChange: (filters: Partial<TaskFilters>) => void;
  onReset: () => void;
};

// barre de filtres : recherche, statut et personne
export function FilterBar({
  filters,
  users,
  counts,
  onChange,
  onReset,
}: Props) {
  const hasFilters =
    filters.search !== "" ||
    filters.status !== null ||
    filters.assigneeId !== null;

  return (
    <div role="search" className="flex flex-wrap items-center gap-2">
      <div className="relative w-full sm:w-60">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted" />
        <input
          id="recherche"
          type="search"
          aria-label="Rechercher par titre"
          placeholder="Rechercher une tâche…"
          value={filters.search}
          onChange={(event) => onChange({ search: event.target.value })}
          className="peer h-8 w-full rounded-lg border border-line bg-canvas pr-8 pl-8 text-[13px] shadow-card transition-colors duration-150 placeholder:text-muted hover:border-line-strong pointer-coarse:h-10 pointer-coarse:text-base"
        />
        {filters.search ? (
          <button
            type="button"
            aria-label="Effacer la recherche"
            onClick={() => onChange({ search: "" })}
            className="absolute top-1/2 right-1.5 flex size-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:bg-ink/6 hover:text-ink"
          >
            <XIcon className="size-3.5" />
          </button>
        ) : (
          <span className="pointer-events-none absolute top-1/2 right-2 flex -translate-y-1/2 peer-focus:hidden">
            <Kbd>/</Kbd>
          </span>
        )}
      </div>

      <StatusTabs
        value={filters.status}
        counts={counts}
        onChange={(status) => onChange({ status })}
      />

      <div className="flex items-center gap-2 sm:ml-auto">
        <UserFilter
          users={users}
          value={filters.assigneeId}
          onChange={(assigneeId) => onChange({ assigneeId })}
        />
        {hasFilters && (
          <Button
            variant="ghost"
            onClick={onReset}
            className="motion-safe:animate-rise"
          >
            <XIcon />
            Effacer les filtres
          </Button>
        )}
      </div>
    </div>
  );
}
