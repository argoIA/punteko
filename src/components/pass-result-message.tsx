import { AlertIcon } from "./alert-icon";
import { CheckIcon } from "./check-icon";
import { GiftIcon } from "./gift-icon";
import { Notice } from "./notice";
import type { PassResult } from "./pass-result";
import { StampProgress } from "./stamp-progress";

const ICONS = {
  success: <CheckIcon className="stroke-[2.25]" />,
  reward: <GiftIcon className="stroke-[1.75]" />,
  danger: <AlertIcon className="stroke-2" />,
};

type PassResultMessageProps = {
  result: PassResult;
};

export function PassResultMessage({ result }: PassResultMessageProps) {
  const { variant, title, detail, stamps } = result;

  return (
    <>
      <Notice variant={variant} icon={ICONS[variant]} title={title}>
        {detail}
      </Notice>
      {stamps && <StampProgress stampCount={stamps.count} stampsRequired={stamps.required} highlight="new" />}
    </>
  );
}
