"use client";

import { useEffect, useState } from "react";
import { StampRing } from "./stamp-ring";

const STAMP_COUNT = 6;
const STEP_COUNT = STAMP_COUNT * 2;
const STEP_INTERVAL_MS = 150;
const STILL_STEP = 3;

const TONES = {
  default: { ring: "text-primary", empty: "fill-stamp-empty" },
  onPrimary: { ring: "text-on-primary", empty: "fill-on-primary-muted" },
  current: { ring: "", empty: "fill-stamp-empty" },
};

type StampLoaderProps = {
  tone?: keyof typeof TONES;
  className?: string;
};

export function StampLoader({ tone = "default", className = "size-6" }: StampLoaderProps) {
  const [step, setStep] = useState(STILL_STEP);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setInterval(() => setStep((current) => (current + 1) % STEP_COUNT), STEP_INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  const isFilling = step <= STAMP_COUNT;

  return (
    <StampRing
      stamped={isFilling ? step : STAMP_COUNT}
      firstStamped={isFilling ? 0 : step - STAMP_COUNT}
      className={`shrink-0 [&_circle]:transition-colors ${TONES[tone].ring} ${className}`}
      emptyClassName={TONES[tone].empty}
    />
  );
}
