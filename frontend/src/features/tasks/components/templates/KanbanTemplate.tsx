import type { ReactNode } from "react";

type Props = {
  action: ReactNode;
  filters: ReactNode;
  notices: ReactNode;
  children: ReactNode;
};

export function KanbanTemplate({ action, filters, notices, children }: Props) {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-4 p-4 sm:p-6">
      <header className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Kanban</h1>
        {action}
      </header>
      {filters}
      {notices}
      {children}
    </main>
  );
}
