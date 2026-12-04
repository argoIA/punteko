import { bigButtonClass } from "./big-button-class";
import { Spinner } from "./spinner";

type BigSubmitButtonProps = {
  label: string;
  isPending: boolean;
};

export function BigSubmitButton({ label, isPending }: BigSubmitButtonProps) {
  return (
    <button type="submit" disabled={isPending} className={bigButtonClass("primary")}>
      {isPending ? (
        <>
          <Spinner />
          <span className="sr-only">Un momento…</span>
        </>
      ) : (
        label
      )}
    </button>
  );
}
