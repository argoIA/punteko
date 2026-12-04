import { Icon, type IconProps } from "./icon";

export function BackIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="m14.5 6-6 6 6 6" />
    </Icon>
  );
}
