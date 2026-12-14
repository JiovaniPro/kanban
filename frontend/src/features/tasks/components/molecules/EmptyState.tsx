import { Button } from "../atoms/Button";
import { PlusIcon } from "../atoms/icons";

const COLUMNS = [
  { x: 12, dot: "fill-todo" },
  { x: 82, dot: "fill-progress" },
  { x: 152, dot: "fill-lime-ink" },
];
const CARDS = [
  [12, 34],
  [12, 62],
  [82, 34],
  [152, 34],
];

// un petit tableau dessiné, avec une carte vert fluo en plein déplacement
function Illustration() {
  return (
    <svg aria-hidden viewBox="0 0 224 136" className="mb-6 w-56">
      {COLUMNS.map(({ x, dot }) => (
        <g key={x}>
          <rect
            x={x}
            y="8"
            width="60"
            height="120"
            rx="12"
            className="fill-surface stroke-line"
          />
          <circle cx={x + 12} cy="22" r="3" className={dot} />
          <rect
            x={x + 20}
            y="19.5"
            width="22"
            height="5"
            rx="2.5"
            className="fill-line-strong"
          />
        </g>
      ))}
      {CARDS.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect
            x={x + 6}
            y={y}
            width="48"
            height="22"
            rx="6"
            className="fill-canvas stroke-line"
          />
          <rect
            x={x + 12}
            y={y + 7}
            width="26"
            height="3"
            rx="1.5"
            className="fill-line-strong"
          />
          <rect
            x={x + 12}
            y={y + 13}
            width="16"
            height="3"
            rx="1.5"
            className="fill-line"
          />
        </g>
      ))}
      <g transform="rotate(-6 128 86)">
        <rect
          x="104"
          y="78"
          width="52"
          height="24"
          rx="6"
          className="fill-ink/10"
          transform="translate(2 5)"
        />
        <rect
          x="104"
          y="78"
          width="52"
          height="24"
          rx="6"
          className="fill-lime stroke-lime-ink"
        />
        <rect
          x="111"
          y="85"
          width="28"
          height="3"
          rx="1.5"
          className="fill-ink"
        />
        <rect
          x="111"
          y="91"
          width="18"
          height="3"
          rx="1.5"
          className="fill-ink/40"
        />
      </g>
      <path
        d="M150 94v14l3.5-3.5 2.5 5.5 2.2-1-2.4-5.2h4.2z"
        className="fill-ink stroke-canvas"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// écran affiché tant qu'il n'y a aucune tâche
export function EmptyState({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-line bg-canvas px-6 py-16 text-center shadow-card motion-safe:animate-rise">
      <Illustration />
      <p className="text-base font-semibold">
        Aucune tâche pour l&apos;instant.
      </p>
      <p className="mt-1 max-w-xs text-sm leading-relaxed text-pretty text-muted">
        Créez la première, puis faites-la glisser d&apos;une colonne à
        l&apos;autre.
      </p>
      <Button variant="primary" className="mt-6" onClick={onCreate}>
        <PlusIcon className="size-4 text-lime" strokeWidth={2} />
        Créer une tâche
      </Button>
    </div>
  );
}
