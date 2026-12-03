import type { ComponentProps } from "react";

type CheckboxFieldProps = ComponentProps<"input"> & {
  name: string;
  checkedColor: string;
  error?: string;
};

export function CheckboxField({
  name,
  checkedColor,
  error,
  required,
  children,
  ...inputProps
}: CheckboxFieldProps) {
  const errorId = `${name}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex cursor-pointer items-start gap-3 py-1 text-sm text-neutral-800">
        <span className="relative size-6 shrink-0">
          <input
            type="checkbox"
            name={name}
            required={required}
            aria-invalid={error !== undefined}
            aria-describedby={error ? errorId : undefined}
            style={{ color: checkedColor }}
            className="peer size-6 cursor-pointer appearance-none rounded-md border border-neutral-400 bg-white transition-colors checked:border-current checked:bg-current aria-invalid:border-red-600"
            {...inputProps}
          />
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 scale-50 text-white opacity-0 transition duration-150 peer-checked:scale-100 peer-checked:opacity-100 motion-reduce:transition-none"
          >
            <path
              d="m7 12.5 3.5 3.5L17 9"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="pt-0.5">
          {children}
          {required && (
            <span className="ml-0.5 text-red-600" aria-hidden="true">
              *
            </span>
          )}
        </span>
      </label>
      {error && (
        <p id={errorId} className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
