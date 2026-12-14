import type { ReactNode } from "react";

type Props = { className?: string; strokeWidth?: number };

function Icon({
  className = "size-4",
  strokeWidth = 1.5,
  children,
}: Props & { children: ReactNode }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export const PlusIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M8 3.5v9M3.5 8h9" />
  </Icon>
);

export const PencilIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M11 3a1.4 1.4 0 0 1 2 2l-7.5 7.5-2.8.8.8-2.8zM9.5 4.5l2 2" />
  </Icon>
);

export const TrashIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M2.5 4.5h11M6 4.5V3h4v1.5M4 4.5l.6 8.5h6.8l.6-8.5M6.5 7.5v3M9.5 7.5v3" />
  </Icon>
);

export const SearchIcon = (props: Props) => (
  <Icon {...props}>
    <circle cx="7" cy="7" r="4.25" />
    <path d="m10.25 10.25 3 3" />
  </Icon>
);

export const AlertIcon = (props: Props) => (
  <Icon {...props}>
    <circle cx="8" cy="8" r="6.25" />
    <path d="M8 5v3.5M8 11h.01" />
  </Icon>
);

export const CheckIcon = (props: Props) => (
  <Icon {...props}>
    <path d="m3.5 8.5 3 3 6-7" />
  </Icon>
);

export const XIcon = (props: Props) => (
  <Icon {...props}>
    <path d="m4.5 4.5 7 7m0-7-7 7" />
  </Icon>
);

export const RefreshIcon = (props: Props) => (
  <Icon {...props}>
    <path d="M13.25 8a5.25 5.25 0 1 1-1.55-3.7M13.25 2.75v3h-3" />
  </Icon>
);

// les trois colonnes du logo, en version trait
export const ColumnsIcon = (props: Props) => (
  <Icon {...props}>
    <rect x="1.75" y="4" width="3.5" height="9" rx="1" />
    <rect x="6.25" y="2.5" width="3.5" height="11" rx="1" />
    <rect x="10.75" y="4" width="3.5" height="9" rx="1" />
  </Icon>
);
