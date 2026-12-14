import type { User } from "../../types/user";
import { Avatar } from "../atoms/Avatar";

type Props = {
  users: User[];
  value: number | null;
  onChange: (userId: number | null) => void;
};

// un clic sur un avatar filtre sur la personne, un second clic annule
export function UserFilter({ users, value, onChange }: Props) {
  return (
    <div
      role="group"
      aria-label="Filtrer par assigné"
      className="flex items-center gap-0.5"
    >
      {users.map((user) => {
        const isActive = value === user.id;
        return (
          <button
            key={user.id}
            type="button"
            aria-label={user.name}
            aria-pressed={isActive}
            title={user.name}
            onClick={() => onChange(isActive ? null : user.id)}
            className={`cursor-pointer rounded-full p-0.5 ring-2 transition duration-150 pointer-coarse:p-1.5 ${
              isActive ? "ring-ink" : "ring-transparent hover:ring-line-strong"
            } ${value !== null && !isActive ? "opacity-40 hover:opacity-100" : ""}`}
          >
            <Avatar name={user.name} size="md" />
          </button>
        );
      })}
    </div>
  );
}
