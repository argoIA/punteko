import { CheckIcon } from "./check-icon";
import { ErrorNotice } from "./error-notice";
import { GiftIcon } from "./gift-icon";
import type { PassResult } from "./pass-result";

type PassResultMessageProps = {
  result: PassResult;
};

export function PassResultMessage({ result }: PassResultMessageProps) {
  const { kind, title, customer, detail } = result;

  if (kind === "error") {
    return (
      <>
        <h1 className="mb-8 text-3xl font-semibold tracking-tight">{customer}</h1>
        <ErrorNotice title={title}>{detail}</ErrorNotice>
      </>
    );
  }

  const ResultIcon = kind === "full" ? GiftIcon : CheckIcon;
  return (
    <div role="status" className="flex flex-col items-center">
      <div className="flex size-20 items-center justify-center rounded-full bg-green-9 text-white">
        <ResultIcon className="size-11" />
      </div>
      <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance">{title}</h1>
      <p className="mt-3 text-xl font-medium text-balance">{customer}</p>
      <p className="mt-0.5 text-lg text-balance text-neutral-600">{detail}</p>
    </div>
  );
}
