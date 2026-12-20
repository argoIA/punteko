import { Icon, type IconProps } from "../Icon";

export function BellIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M6 10a6 6 0 0 1 12 0c0 5 2 6.5 2 6.5H4S6 15 6 10" />
      <path d="M10 20a2.2 2.2 0 0 0 4 0" />
    </Icon>
  );
}
