"use client";

import { useRef, useState, type SyntheticEvent } from "react";
import { Button } from "@/components/button";
import { ButtonLink } from "@/components/button-link";
import { openDialog } from "@/components/dialog";
import { TextareaField } from "@/components/textarea-field";
import {
  MESSAGE_MAX_LENGTH,
  cleanMessage,
  isValidMessage,
  messageLength,
  recipientsText,
} from "@/domain/notification";
import { NotificationPreview } from "./notification-preview";
import { SendDialog } from "./send-dialog";

type NotificationFormProps = {
  recipientCount: number;
  businessName: string;
  logoUrl: string;
  today: string;
};

export function NotificationForm({ recipientCount, businessName, logoUrl, today }: NotificationFormProps) {
  const [text, setText] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const message = cleanMessage(text);

  const confirmSending = (event: SyntheticEvent) => {
    event.preventDefault();
    openDialog(dialogRef.current);
  };

  return (
    <>
      <form
        onSubmit={confirmSending}
        className="flex flex-col gap-6 xl:grid xl:grid-cols-[2fr_1fr] xl:grid-rows-[auto_1fr] xl:gap-x-10"
      >
        <TextareaField
          label="Mensaje"
          name="message"
          placeholder="Nuevo tiramisú de pistacho"
          value={text}
          onChange={(event) => setText(event.target.value)}
          length={messageLength(text)}
          lengthLimit={MESSAGE_MAX_LENGTH}
        />
        <div className="xl:col-start-2 xl:row-span-2 xl:row-start-1">
          <NotificationPreview news={{ message, sentOn: today }} businessName={businessName} logoUrl={logoUrl} />
        </div>
        <div className="flex flex-col gap-2 xl:flex-row-reverse xl:items-start xl:gap-3">
          <div className="xl:flex-1">
            <Button type="submit" disabled={!isValidMessage(text)}>
              Enviar a {recipientsText(recipientCount)}
            </Button>
          </div>
          <div className="xl:w-40">
            <ButtonLink href="/dashboard/notifications" variant="secondary">
              Cancelar
            </ButtonLink>
          </div>
        </div>
      </form>
      <SendDialog ref={dialogRef} message={message} recipientCount={recipientCount} />
    </>
  );
}
