import { Icon, type IconProps } from "../Icon";

export function HandIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M8 14V6.5a1.5 1.5 0 0 1 3 0V11" />
      <path d="M11 6.7V4.2a1.5 1.5 0 0 1 3 0V11" />
      <path d="M14 5.2a1.5 1.5 0 0 1 3 0v6.1" />
      <path d="M17 7.5a1.5 1.5 0 0 1 3 0v6.8c0 4.4-2.3 7-6 7-3 0-4.7-1.3-6-3.3l-3.2-4.2a1.5 1.5 0 0 1 2.3-1.9L8 13" />
    </Icon>
  );
}
