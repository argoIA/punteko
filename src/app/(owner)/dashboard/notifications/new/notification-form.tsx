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
import { FormLayout } from "./form-layout";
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
      <form onSubmit={confirmSending}>
        <FormLayout
          field={
            <TextareaField
              label="Mensaje"
              name="message"
              placeholder="Nuevo tiramisú de pistacho"
              value={text}
              onChange={(event) => setText(event.target.value)}
              length={messageLength(text)}
              lengthLimit={MESSAGE_MAX_LENGTH}
            />
          }
          preview={
            <NotificationPreview news={{ message, sentOn: today }} businessName={businessName} logoUrl={logoUrl} />
          }
          submit={
            <Button type="submit" disabled={!isValidMessage(text)}>
              Enviar a {recipientsText(recipientCount)}
            </Button>
          }
          cancel={
            <ButtonLink href="/dashboard/notifications" variant="secondary">
              Cancelar
            </ButtonLink>
          }
        />
      </form>
      <SendDialog ref={dialogRef} message={message} recipientCount={recipientCount} />
    </>
  );
}
