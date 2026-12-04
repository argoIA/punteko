import { Spinner } from "./spinner";

type PendingNoticeProps = {
  label: string;
};

export function PendingNotice({ label }: PendingNoticeProps) {
  return (
    <p role="status" className="flex items-center justify-center gap-3 text-lg font-semibold">
      <Spinner />
      {label}
    </p>
  );
}
