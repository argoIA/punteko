import { FormLayout } from "../FormLayout";

const barClass = "animate-pulse bg-surface";
const textClass = `${barClass} my-0.75 h-3.5 rounded-field`;
const buttonClass = `${barClass} h-13 w-full rounded-control`;

export function NotificationFormSkeleton() {
  return (
    <div aria-hidden="true">
      <FormLayout
        field={
          <div className="flex flex-col gap-1.5">
            <div className={`${textClass} w-16`} />
            <div className={`${barClass} h-31 rounded-field`} />
            <div className="flex justify-between">
              <div className={`${textClass} w-40`} />
              <div className={`${textClass} w-12`} />
            </div>
          </div>
        }
        preview={
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <div className={`${textClass} w-22`} />
              <div className={`${barClass} h-11 w-43.5 rounded-control`} />
            </div>
            <div className={`${barClass} h-22 rounded-control`} />
            <div className={`${textClass} w-4/5`} />
          </div>
        }
        submit={<div className={buttonClass} />}
        cancel={<div className={buttonClass} />}
      />
    </div>
  );
}
