import type { ComponentProps } from "react";

type FieldProps = ComponentProps<"input"> & {
  label: string;
  name: string;
  error: string | undefined;
};

export function Field({ label, name, error, required, ...inputProps }: FieldProps) {
  const errorId = `${name}-error`;

  return (
    <div className="flex flex-col">
      <label htmlFor={name} className="pb-1.5 text-sm font-semibold text-text">
        {label}
        {required && (
          <span className="ml-0.5 text-danger-text" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <input
        id={name}
        name={name}
        required={required}
        aria-invalid={error !== undefined}
        aria-describedby={error ? errorId : undefined}
        className="h-13 w-full rounded-field border-2 border-border bg-bg px-3.5 text-base text-text placeholder:text-text-placeholder not-placeholder-shown:border-border-strong aria-invalid:border-danger"
        {...inputProps}
      />
      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-danger-text">
          {error}
        </p>
      )}
    </div>
  );
}
