import { Spinner } from "@/components/spinner";

type SubmitButtonProps = {
  label: string;
  pendingLabel: string;
  isPending: boolean;
};

export function SubmitButton({ label, pendingLabel, isPending }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={isPending}
      className="flex h-11 items-center justify-center rounded-full bg-neutral-900 px-6 text-sm font-semibold text-white"
    >
      {isPending ? (
        <>
          <Spinner />
          <span className="sr-only">{pendingLabel}</span>
        </>
      ) : (
        label
      )}
    </button>
  );
}
