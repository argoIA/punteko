import { useState } from "react";
import { SegmentedControl } from "@/components/segmented-control";
import type { News } from "@/domain/news";
import { AndroidPreview } from "./android-preview";
import { IphonePreview } from "./iphone-preview";

const PHONES = {
  iPhone: {
    Preview: IphonePreview,
    note: "Vista aproximada del aviso en la pantalla bloqueada.",
  },
  Android: {
    Preview: AndroidPreview,
    note: "Tu mensaje se lee al abrir la tarjeta.",
  },
};

type Phone = keyof typeof PHONES;

export type PhonePreviewProps = {
  news: News;
  businessName: string;
  logoUrl: string;
};

export function NotificationPreview(previewProps: PhonePreviewProps) {
  const [phone, setPhone] = useState<Phone>("iPhone");
  const { Preview, note } = PHONES[phone];

  return (
    <section aria-label="Vista previa" className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-text">Vista previa</h2>
        <SegmentedControl
          label="Teléfono de la vista previa"
          options={["iPhone", "Android"]}
          selected={phone}
          onSelect={setPhone}
        />
      </div>
      <div className="rounded-control bg-surface p-3">
        <Preview {...previewProps} />
      </div>
      <p className="text-sm text-text-muted">{note}</p>
    </section>
  );
}
