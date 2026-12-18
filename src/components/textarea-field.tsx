import type { ComponentProps } from "react";

type TextareaFieldProps = Omit<ComponentProps<"textarea">, "maxLength"> & {
  label: string;
  name: string;
  length: number;
  lengthLimit: number;
};

export function TextareaField({ label, name, length, lengthLimit, ...textareaProps }: TextareaFieldProps) {
  const helpId = `${name}-help`;
  const excess = length - lengthLimit;
  const isTooLong = excess > 0;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-semibold text-text">
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        rows={4}
        aria-invalid={isTooLong}
        aria-describedby={helpId}
        className="block w-full resize-none rounded-field border-2 border-border-strong bg-bg px-3.5 py-3 text-base text-text placeholder-shown:border-border placeholder:text-text-placeholder aria-invalid:border-danger"
        {...textareaProps}
      />
      <p
        id={helpId}
        className={`flex justify-between gap-3 text-sm ${isTooLong ? "text-danger-text" : "text-text-muted"}`}
      >
        <span>{isTooLong ? excessText(excess) : `Máximo ${lengthLimit} caracteres`}</span>
        <span className="font-mono">
          {length}/{lengthLimit}
        </span>
      </p>
    </div>
  );
}

function excessText(excess: number): string {
  return excess === 1 ? "Te sobra 1 carácter" : `Te sobran ${excess} caracteres`;
}
