import { SelectField } from "@/global/components/atoms/SelectField";
import { UserSelect } from "@/features/users/components/molecules/UserSelect";
import type { User } from "@/features/users/types/user";
import { TASK_STATUSES } from "../../types/task";
import type { TaskFilters, TaskStatus } from "../../types/task";
import { STATUS_LABELS } from "../../utils/labels";

type Props = {
  filters: TaskFilters;
  users: User[];
  onChange: (filters: Partial<TaskFilters>) => void;
};

export function FilterBar({ filters, users, onChange }: Props) {
  return (
    <div role="search" className="grid gap-2 sm:grid-cols-3">
      <input
        type="search"
        aria-label="Rechercher par titre"
        placeholder="Rechercher par titre"
        value={filters.search}
        onChange={(event) => onChange({ search: event.target.value })}
        className="rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm"
      />
      <SelectField
        aria-label="Filtrer par statut"
        value={filters.status ?? ""}
        onChange={(event) =>
          onChange({
            status: (event.target.value || null) as TaskStatus | null,
          })
        }
      >
        <option value="">Tous les statuts</option>
        {TASK_STATUSES.map((status) => (
          <option key={status} value={status}>
            {STATUS_LABELS[status]}
          </option>
        ))}
      </SelectField>
      <UserSelect
        aria-label="Filtrer par assigné"
        users={users}
        value={filters.assigneeId}
        emptyLabel="Tous les utilisateurs"
        onChange={(assigneeId) => onChange({ assigneeId })}
      />
    </div>
  );
}
