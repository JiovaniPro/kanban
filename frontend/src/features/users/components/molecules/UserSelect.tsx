import type { ComponentProps } from "react";
import { SelectField } from "@/global/components/atoms/SelectField";
import type { User } from "../../types/user";
import { Avatar } from "../atoms/Avatar";

type Props = Omit<
  ComponentProps<typeof SelectField>,
  "value" | "onChange" | "leading"
> & {
  users: User[];
  value: number | null;
  emptyLabel: string;
  onChange: (userId: number | null) => void;
};

// liste pour choisir la personne assignée
export function UserSelect({
  users,
  value,
  emptyLabel,
  onChange,
  ...props
}: Props) {
  const selected = users.find((user) => user.id === value);

  return (
    <SelectField
      {...props}
      leading={<Avatar name={selected?.name} />}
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
