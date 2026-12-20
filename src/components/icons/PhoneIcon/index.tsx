import { Icon, type IconProps } from "../Icon";

export function PhoneIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
    </Icon>
  );
}
