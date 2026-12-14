// même forme que le vrai tableau, pour que rien ne saute au chargement
export function BoardSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Chargement des tâches…</span>
      <div aria-hidden className="grid gap-3 md:grid-cols-3">
        {[3, 2, 1].map((cards, column) => (
          <div
            key={column}
            className="flex flex-col gap-2 rounded-[18px] bg-surface p-2"
          >
            <div className="flex h-8 items-center gap-2 px-2">
              <div className="skeleton size-3.5 rounded-full" />
              <div className="skeleton h-3 w-20 rounded" />
            </div>
            {Array.from({ length: cards }, (_, card) => (
              <div
                key={card}
                className="space-y-2.5 rounded-xl border border-line bg-canvas p-3"
              >
                <div className="skeleton h-3.5 w-3/4 rounded" />
                <div className="skeleton h-3 w-1/2 rounded" />
                <div className="flex gap-1.5 pt-1">
                  <div className="skeleton h-8 w-24 rounded-lg" />
                  <div className="skeleton h-8 w-28 rounded-lg" />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
