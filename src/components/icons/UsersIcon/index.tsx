import { Icon, type IconProps } from "../Icon";

export function UsersIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <circle cx="9" cy="8" r="4" />
      <path d="M2 21v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1" />
      <path d="M16 4a4 4 0 0 1 0 8" />
      <path d="M22 21v-1a5 5 0 0 0-3.5-4.8" />
    </Icon>
  );
}
