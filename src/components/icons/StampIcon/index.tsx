import { Icon, type IconProps } from "../Icon";

export function StampIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M5 21h14" />
      <path d="M5 17.5v-2A2.5 2.5 0 0 1 7.5 13H10c.6-2-1.5-3.5-1.5-6a3.5 3.5 0 0 1 7 0c0 2.5-2.1 4-1.5 6h2.5a2.5 2.5 0 0 1 2.5 2.5v2z" />
    </Icon>
  );
}
