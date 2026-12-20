import { Icon, type IconProps } from "../Icon";

export function EmailIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3.5 7.5 7 5.1a2.5 2.5 0 0 0 3 0l7-5.1" />
    </Icon>
  );
}
