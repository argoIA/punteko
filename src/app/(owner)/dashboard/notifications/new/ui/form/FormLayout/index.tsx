import type { ReactNode } from "react";

type FormLayoutProps = {
  field: ReactNode;
  preview: ReactNode;
  submit: ReactNode;
  cancel: ReactNode;
};

export function FormLayout({ field, preview, submit, cancel }: FormLayoutProps) {
  return (
    <div className="flex flex-col gap-6 xl:grid xl:grid-cols-[2fr_1fr] xl:grid-rows-[auto_1fr] xl:gap-x-10">
      {field}
      <div className="xl:col-start-2 xl:row-span-2 xl:row-start-1">{preview}</div>
      <div className="flex flex-col gap-2 xl:flex-row-reverse xl:items-start xl:gap-3">
        <div className="xl:flex-1">{submit}</div>
        <div className="xl:w-40">{cancel}</div>
      </div>
    </div>
  );
}
