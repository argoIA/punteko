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
      <label htmlFor={name} className="pb-1.5 text-sm font-semibold text-neutral-800">
        {label}
        {required && (
          <span className="ml-0.5 text-red-600" aria-hidden="true">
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
        className="h-11 w-full rounded-sm border border-neutral-400 bg-white px-3 text-base text-neutral-900 outline-hidden transition duration-150 placeholder:text-neutral-500 focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 aria-invalid:border-red-600 aria-invalid:ring-red-600 motion-reduce:transition-none"
        {...inputProps}
      />
      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
