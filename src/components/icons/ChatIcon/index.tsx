import { Icon, type IconProps } from "../Icon";

export function ChatIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.2A8 8 0 1 1 20 11.5z" />
    </Icon>
  );
}
