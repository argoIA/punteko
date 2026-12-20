import { Icon, type IconProps } from "../Icon";

export function ChartIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M4 20V10M10 20V4M16 20v-7M21 20H3" />
    </Icon>
  );
}
