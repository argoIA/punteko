import { Icon, type IconProps } from "../Icon";

export function CameraOffIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M4 8h3l1.5-2.5h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
      <path d="m4 3 17 18" />
    </Icon>
  );
}
