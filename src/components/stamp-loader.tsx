"use client";

import { useEffect, useState } from "react";
import { StampRing } from "./stamp-ring";

const STAMP_COUNT = 6;
const STAMP_INTERVAL_MS = 150;
const STILL_STAMPED = 3;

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
  const [stamped, setStamped] = useState(STILL_STAMPED);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setInterval(() => setStamped((count) => (count + 1) % (STAMP_COUNT + 1)), STAMP_INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <StampRing
      stamped={stamped}
      className={`shrink-0 ${TONES[tone].ring} ${className}`}
      emptyClassName={TONES[tone].empty}
    />
  );
}
