import { useRef, type ChangeEvent, type KeyboardEvent } from "react";

const CODE_LENGTH = 6;

type CodeInputProps = {
  error: string | undefined;
  onEdit: () => void;
  onComplete: () => void;
};

export function CodeInput({ error, onEdit, onComplete }: CodeInputProps) {
  const inputs = useRef<HTMLInputElement[]>([]);

  function writeDigits(event: ChangeEvent<HTMLInputElement>, index: number) {
    onEdit();
    const digits = event.target.value.replace(/\D/g, "").slice(0, CODE_LENGTH);
    const start = digits.length === CODE_LENGTH ? 0 : index;
    event.target.value = "";
    inputs.current.slice(start, start + digits.length).forEach((input, offset) => {
      input.value = digits.charAt(offset);
    });
    inputs.current[Math.min(start + digits.length, CODE_LENGTH - 1)]?.focus();
    if (inputs.current.every((input) => input.value !== "")) {
      onComplete();
    }
  }

  function eraseBackwards(event: KeyboardEvent<HTMLInputElement>, index: number) {
    const previousInput = inputs.current[index - 1];
    if (event.key !== "Backspace" || event.currentTarget.value !== "" || !previousInput) {
      return;
    }
    event.preventDefault();
    onEdit();
    previousInput.value = "";
    previousInput.focus();
  }

  return (
    <div role="group" aria-label={`Código de ${CODE_LENGTH} dígitos`}>
      <div className="grid grid-cols-6 gap-2">
        {Array.from({ length: CODE_LENGTH }, (_, index) => (
          <input
            key={index}
            ref={(input) => {
              if (input) {
                inputs.current[index] = input;
              }
            }}
            name="code"
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            required
            aria-label={`Dígito ${index + 1}`}
            aria-invalid={error !== undefined}
            aria-describedby={error ? "code-error" : undefined}
            onChange={(event) => writeDigits(event, index)}
            onKeyDown={(event) => eraseBackwards(event, index)}
            onFocus={(event) => event.currentTarget.select()}
            className="h-15 w-full min-w-0 rounded-field border-2 border-border bg-bg text-center font-mono text-[26px] font-medium text-text valid:border-border-strong aria-invalid:border-danger"
          />
        ))}
      </div>
      {error && (
        <p id="code-error" role="alert" className="mt-1.5 text-sm text-danger-text">
          {error}
        </p>
      )}
    </div>
  );
}
