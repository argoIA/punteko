type AvatarProps = {
  name: string;
  className?: string;
};

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export function Avatar({ name, className = "" }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={`flex size-10 shrink-0 items-center justify-center rounded-full bg-linear-135 from-[#8da4ff] via-primary via-60% to-primary-pressed text-sm font-semibold text-on-primary ${className}`}
    >
      {initialsOf(name)}
    </span>
  );
}
