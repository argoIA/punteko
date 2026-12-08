"use client";

import { useEffect, useState, useTransition } from "react";
import { Button } from "@/components/button";
import { secondsUntilResend } from "@/domain/resend-countdown";
import { resendCode } from "./actions";
import { CountdownSeconds } from "./countdown-seconds";

const TICK_MS = 1000;

type ResendButtonProps = {
  sentAt: string;
  renderedAt: string;
};

export function ResendButton({ sentAt: initialSentAt, renderedAt }: ResendButtonProps) {
  const [sentAt, setSentAt] = useState(() => new Date(initialSentAt));
  const [now, setNow] = useState(() => new Date(renderedAt));
  const [error, setError] = useState<string>();
  const [isResending, startResending] = useTransition();
  const seconds = secondsUntilResend(sentAt, now);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const timer = setInterval(tick, TICK_MS);
    return () => clearInterval(timer);
  }, []);

  function resend() {
    startResending(async () => {
      const result = await resendCode();
      setError(result.error);
      if (result.sentAt) {
        const resentAt = new Date(result.sentAt);
        setSentAt(resentAt);
        setNow(resentAt);
      }
    });
  }

  return (
    <div className="flex flex-col items-center">
      <p className="flex items-center gap-0.5 text-sm text-text-muted">
        ¿No recibiste un código?
        <Button type="button" variant="ghost" onClick={resend} disabled={isResending || seconds > 0}>
          {isResending ? (
            "Reenviando…"
          ) : seconds > 0 ? (
            <span>
              Reenviar en <CountdownSeconds seconds={seconds} /> s
            </span>
          ) : (
            "Reenviar ahora"
          )}
        </Button>
      </p>
      {error && (
        <p role="alert" className="text-sm text-danger-text">
          {error}
        </p>
      )}
    </div>
  );
}
