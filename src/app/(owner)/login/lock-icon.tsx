export type LockState = "checking" | "open" | "error";

const LOCK_ANIMATIONS: Record<LockState, string> = {
  checking: "motion-safe:animate-lock-jiggle",
  open: "",
  error: "motion-safe:animate-lock-shake",
};

type LockIconProps = {
  state: LockState;
};

export function LockIcon({ state }: LockIconProps) {
  const isOpen = state === "open";

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`size-6 shrink-0 ${LOCK_ANIMATIONS[state]}`}>
      <path
        d={isOpen ? "M8 10.5V5a4 4 0 0 1 8 0v2" : "M8 10.5V7.5a4 4 0 0 1 8 0v3"}
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        className={isOpen ? "transform-fill motion-safe:animate-lock-open" : ""}
      />
      <rect x="5" y="10.5" width="14" height="10" rx="3" fill="currentColor" />
      <circle cx="12" cy="15.5" r="1.6" className="fill-primary" />
    </svg>
  );
}
