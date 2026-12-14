import { Button } from "../atoms/Button";
import { SearchIcon, XIcon } from "../atoms/icons";

// message quand aucune tâche ne correspond aux filtres
export function NoResults({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-line-strong px-6 py-16 text-center motion-safe:animate-rise">
      <span className="mb-4 flex size-11 items-center justify-center rounded-full bg-surface text-muted">
        <SearchIcon className="size-5" />
      </span>
      <p className="font-semibold">Aucune tâche ne correspond à vos filtres.</p>
      <p className="mt-1 text-sm text-muted">
        Essayez un autre mot ou une autre personne.
      </p>
      <Button className="mt-5" onClick={onReset}>
        <XIcon />
        Effacer les filtres
      </Button>
    </div>
  );
}
