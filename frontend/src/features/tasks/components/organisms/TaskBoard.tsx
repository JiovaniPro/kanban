"use client";

import { useCallback, useState } from "react";
import { useUsers } from "@/features/users/hooks/use-users";
import { useShortcuts } from "../../hooks/use-shortcuts";
import { useTaskBoard } from "../../hooks/use-task-board";
import { EMPTY_FILTERS, useTasksStore } from "../../store/tasks-store";
import { TASK_STATUSES } from "../../types/task";
import type { Task, TaskStatus } from "../../types/task";
import { Button } from "../atoms/Button";
import { AlertIcon, PlusIcon, RefreshIcon } from "../atoms/icons";
import { Kbd } from "../atoms/Kbd";
import { BoardSkeleton } from "../molecules/BoardSkeleton";
import { BoardSummary } from "../molecules/BoardSummary";
import { ConfirmDialog } from "../molecules/ConfirmDialog";
import { EmptyState } from "../molecules/EmptyState";
import { FilterBar } from "../molecules/FilterBar";
import { NoResults } from "../molecules/NoResults";
import { Notice } from "../molecules/Notice";
import { Toast } from "../molecules/Toast";
import { KanbanTemplate } from "../templates/KanbanTemplate";
import { TaskColumn } from "./TaskColumn";
import { TaskFormDialog } from "./TaskFormDialog";

export function TaskBoard() {
  const { users, error: usersError, reload: reloadUsers } = useUsers();
  const { columns, counts, totals, total, filters } = useTaskBoard();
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

  // null = fermé, sans task = création (avec le statut de la colonne cliquée)
  const [form, setForm] = useState<{ task?: Task; status?: TaskStatus } | null>(
    null,
  );
  const [toDelete, setToDelete] = useState<Task | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const clearSuccess = useCallback(() => setSuccess(null), []);

  const isReady = !isLoading && !loadError;
  const visibleStatuses = TASK_STATUSES.filter(
    (status) => !filters.status || status === filters.status,
  );
  const isSearching =
    filters.search.trim() !== "" || filters.assigneeId !== null;
  const noMatch =
    isSearching &&
    visibleStatuses.every((status) => columns[status].length === 0);

  useShortcuts({
    "/": () => document.getElementById("recherche")?.focus(),
    n: () => isReady && setForm({}),
  });

  const move = async (id: number, status: TaskStatus) => {
    const selectId = `statut-${id}`;
    // la carte change de colonne : sans ça, le focus clavier se perd
    const hadFocus = document.activeElement?.id === selectId;
    await moveTask(id, status);
    if (hadFocus)
      requestAnimationFrame(() => document.getElementById(selectId)?.focus());
  };

  return (
    <KanbanTemplate
      action={
        <Button
          variant="primary"
          disabled={!isReady}
          onClick={() => setForm({})}
        >
          <PlusIcon className="size-4 text-lime" strokeWidth={2} />
          {/* sous 360 px on ne garde que le +, le texte reste lu à voix haute */}
          <span className="max-[360px]:sr-only">Nouvelle tâche</span>
          <Kbd tone="dark">N</Kbd>
        </Button>
      }
      summary={isReady && total > 0 && <BoardSummary totals={totals} />}
      filters={
        // rien à filtrer sur un tableau vide ou en erreur
        (isLoading || (isReady && total > 0)) && (
          <FilterBar
            filters={filters}
            users={users}
            counts={isReady ? counts : null}
            onChange={setFilters}
            onReset={() => setFilters(EMPTY_FILTERS)}
          />
        )
      }
      notices={
        <>
          {usersError && (
            <Notice>Utilisateurs indisponibles : {usersError}</Notice>
          )}
          {actionError && (
            <Notice
              action={
                <Button variant="ghost" onClick={dismissError}>
                  Fermer
                </Button>
              }
            >
              Modification annulée : {actionError}
            </Notice>
          )}
        </>
      }
    >
      {isLoading && <BoardSkeleton />}

      {loadError && (
        <div
          role="alert"
          className="flex flex-col items-center py-20 text-center motion-safe:animate-rise"
        >
          <span className="mb-4 flex size-11 items-center justify-center rounded-full bg-danger-soft text-danger-ink">
            <AlertIcon className="size-5" />
          </span>
          <p className="font-semibold">Impossible de charger les tâches.</p>
          <p className="mt-1 text-sm text-muted">{loadError}</p>
          <Button
            className="mt-5"
            onClick={() => {
              reloadUsers();
              void fetchTasks();
            }}
          >
            <RefreshIcon />
            Réessayer
          </Button>
        </div>
      )}

      {isReady && total === 0 && <EmptyState onCreate={() => setForm({})} />}

      {isReady && total > 0 && noMatch && (
        <NoResults onReset={() => setFilters(EMPTY_FILTERS)} />
      )}

      {isReady && total > 0 && !noMatch && (
        <div
          className={`grid gap-3 ${visibleStatuses.length > 1 ? "md:grid-cols-3" : "mx-auto w-full max-w-2xl"}`}
        >
          {visibleStatuses.map((status) => (
            <TaskColumn
              key={status}
              status={status}
              tasks={columns[status]}
              users={users}
              pendingIds={pendingIds}
              onMove={move}
              onAssign={assignTask}
              onEdit={(task) => setForm({ task })}
              onDelete={setToDelete}
              onCreate={(status) => setForm({ status })}
            />
          ))}
        </div>
      )}

      {form && (
        <TaskFormDialog
          task={form.task}
          initialStatus={form.status}
          users={users}
          onSubmit={async (input) => {
            if (form.task) await updateTask(form.task.id, input);
            else await addTask(input);
            setSuccess(form.task ? "Tâche modifiée." : "Tâche créée.");
          }}
          onClose={() => setForm(null)}
        />
      )}

      {toDelete && (
        <ConfirmDialog
          title="Supprimer la tâche ?"
          message={`« ${toDelete.title} » sera définitivement supprimée.`}
          confirmLabel="Supprimer"
          onConfirm={async () => {
            await deleteTask(toDelete.id);
            setSuccess("Tâche supprimée.");
          }}
          onClose={() => setToDelete(null)}
        />
      )}

      <Toast message={success} onDone={clearSuccess} />
    </KanbanTemplate>
  );
}
