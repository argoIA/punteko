import { useEffect, useState, useTransition } from "react";
import { Button } from "@/components/button";
import { secondsUntilResend } from "@/domain/resend-countdown";
import { sendCode } from "./actions";
import { CountdownSeconds } from "./countdown-seconds";

const TICK_MS = 1000;

type ResendButtonProps = {
  email: string;
};

export function ResendButton({ email }: ResendButtonProps) {
  const [sentAt, setSentAt] = useState(() => new Date());
  const [now, setNow] = useState(() => new Date());
  const [error, setError] = useState<string>();
  const [isResending, startResending] = useTransition();
  const seconds = secondsUntilResend(sentAt, now);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), TICK_MS);
    return () => clearInterval(timer);
  }, []);

  function resend() {
    startResending(async () => {
      const result = await sendCode(email);
      setError(result.error);
      if (!result.error) {
        const resentAt = new Date();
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
