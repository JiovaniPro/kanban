import type { ReactNode } from "react";
import { Logo } from "../atoms/Logo";

type Props = {
  action: ReactNode;
  summary: ReactNode;
  filters: ReactNode;
  notices: ReactNode;
  children: ReactNode;
};

// mise en page : en-tête avec le logo, titre de la page, puis le tableau
export function KanbanTemplate({
  action,
  summary,
  filters,
  notices,
  children,
}: Props) {
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-line bg-canvas/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-2.5 px-4 sm:px-6 lg:px-8">
          <Logo />
          <span className="text-[15px] font-semibold tracking-tight">
            Kanban
          </span>
          <div className="ml-auto">{action}</div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 pt-8 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-balance">
              Tableau des tâches
            </h1>
            <p className="mt-1 text-sm text-muted">
              Les tâches de l&apos;équipe, en un coup d&apos;œil.
            </p>
          </div>
          {summary}
        </div>
        {filters}
        {notices}
        {children}
      </main>
    </>
  );
}
