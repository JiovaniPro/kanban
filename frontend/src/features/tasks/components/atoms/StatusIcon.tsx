import type { TaskStatus } from "../../types/task";

// une forme par statut, pour ne pas compter que sur la couleur
export function StatusIcon({ status }: { status: TaskStatus }) {
  if (status === "DONE") {
    return (
      <svg aria-hidden viewBox="0 0 14 14" className="size-3.5 shrink-0">
        <circle
          cx="7"
          cy="7"
          r="6.25"
          className="fill-lime stroke-lime-ink"
          strokeWidth="1"
        />
        <path
          d="m4.4 7.2 1.8 1.8 3.4-3.9"
          fill="none"
          className="stroke-ink"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden
      viewBox="0 0 14 14"
      className={`size-3.5 shrink-0 ${status === "TODO" ? "text-todo" : "text-progress"}`}
    >
      <circle
        cx="7"
        cy="7"
        r="5.75"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      {status === "IN_PROGRESS" && (
        <path d="M7 3.5a3.5 3.5 0 0 1 0 7z" fill="currentColor" />
      )}
    </svg>
  );
}
