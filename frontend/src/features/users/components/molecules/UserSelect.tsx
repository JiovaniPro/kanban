import type { ComponentProps } from "react";
import { SelectField } from "@/global/components/atoms/SelectField";
import type { User } from "../../types/user";

type Props = Omit<ComponentProps<"select">, "value" | "onChange"> & {
  users: User[];
  value: number | null;
  emptyLabel: string;
  onChange: (userId: number | null) => void;
};

export function UserSelect({
  users,
  value,
  emptyLabel,
  onChange,
  ...props
}: Props) {
  return (
    <SelectField
      {...props}
      value={value ?? ""}
      onChange={(event) =>
        onChange(event.target.value ? Number(event.target.value) : null)
      }
    >
      <option value="">{emptyLabel}</option>
      {users.map((user) => (
        <option key={user.id} value={user.id}>
          {user.name}
        </option>
      ))}
    </SelectField>
  );
}
