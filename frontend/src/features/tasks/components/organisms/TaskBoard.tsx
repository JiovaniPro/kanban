"use client";

import { useState } from "react";
import { useUsers } from "@/features/users/hooks/use-users";
import { useTaskBoard } from "../../hooks/use-task-board";
import { useTasksStore } from "../../store/tasks-store";
import { TASK_STATUSES } from "../../types/task";
import type { Task } from "../../types/task";
import { Button } from "../atoms/Button";
import { ConfirmDialog } from "../molecules/ConfirmDialog";
import { FilterBar } from "../molecules/FilterBar";
import { KanbanTemplate } from "../templates/KanbanTemplate";
import { TaskColumn } from "./TaskColumn";
import { TaskFormDialog } from "./TaskFormDialog";

export function TaskBoard() {
  const { users, error: usersError, reload: reloadUsers } = useUsers();
  const { columns, filters, total } = useTaskBoard();
  const {
    isLoading,
    loadError,
    actionError,
    pendingIds,
    fetchTasks,
    addTask,
    updateTask,
    moveTask,
    assignTask,
    deleteTask,
    setFilters,
    dismissError,
  } = useTasksStore();

  // `null` : fermé ; `{}` : création ; `{ task }` : modification.
  const [form, setForm] = useState<{ task?: Task } | null>(null);
  const [toDelete, setToDelete] = useState<Task | null>(null);

  const isReady = !isLoading && !loadError;
  const visibleStatuses = TASK_STATUSES.filter(
    (status) => !filters.status || status === filters.status,
  );

  return (
    <KanbanTemplate
      action={
        <Button
          variant="primary"
          disabled={!isReady}
          onClick={() => setForm({})}
        >
          Nouvelle tâche
        </Button>
      }
      filters={
        <FilterBar filters={filters} users={users} onChange={setFilters} />
      }
      notices={
        <>
          {usersError && (
            <p
              role="alert"
              className="rounded-md bg-red-50 p-3 text-sm text-red-800"
            >
              Utilisateurs indisponibles : {usersError}
            </p>
          )}
          {actionError && (
            <div
              role="alert"
              className="flex items-center justify-between gap-3 rounded-md bg-red-50 p-3 text-sm text-red-800"
            >
              <span>Modification annulée : {actionError}</span>
              <Button onClick={dismissError}>Fermer</Button>
            </div>
          )}
        </>
      }
    >
      {isLoading && (
        <p role="status" className="py-12 text-center text-zinc-500">
          Chargement des tâches…
        </p>
      )}

      {loadError && (
        <div role="alert" className="space-y-3 py-12 text-center">
          <p className="text-red-800">{loadError}</p>
          <Button
            onClick={() => {
              reloadUsers();
              void fetchTasks();
            }}
          >
            Réessayer
          </Button>
        </div>
      )}

      {isReady && total === 0 && (
        <p className="py-12 text-center text-zinc-500">
          Aucune tâche pour l&apos;instant. Créez la première.
        </p>
      )}

      {isReady && total > 0 && (
        <div
          className={`grid items-start gap-4 ${visibleStatuses.length > 1 ? "md:grid-cols-3" : ""}`}
        >
          {visibleStatuses.map((status) => (
            <TaskColumn
              key={status}
              status={status}
              tasks={columns[status]}
              users={users}
              pendingIds={pendingIds}
              onMove={moveTask}
              onAssign={assignTask}
              onEdit={(task) => setForm({ task })}
              onDelete={setToDelete}
            />
          ))}
        </div>
      )}

      {form && (
        <TaskFormDialog
          task={form.task}
          users={users}
          onSubmit={(input) =>
            form.task ? updateTask(form.task.id, input) : addTask(input)
          }
          onClose={() => setForm(null)}
        />
      )}

      {toDelete && (
        <ConfirmDialog
          title="Supprimer la tâche ?"
          message={`« ${toDelete.title} » sera définitivement supprimée.`}
          confirmLabel="Supprimer"
          onConfirm={() => deleteTask(toDelete.id)}
          onClose={() => setToDelete(null)}
        />
      )}
    </KanbanTemplate>
  );
}
