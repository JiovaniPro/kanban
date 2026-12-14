import { useCallback, useEffect, useState } from "react";
import { fetchUsers } from "../services/users-api";
import type { User } from "../types/user";

// lecture seule, un simple état local suffit (pas besoin de store)
export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(() => {
    fetchUsers().then(
      (loaded) => {
        setUsers(loaded);
        setError(null);
      },
      (cause: Error) => setError(cause.message),
    );
  }, []);

  useEffect(reload, [reload]);

  return { users, error, reload };
}
