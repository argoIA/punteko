import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Header } from "@/components/Header";
import { ResetOnVisit } from "@/components/ResetOnVisit";
import { todayInMadrid } from "@/domain/today";
import { findNotificationOutbox } from "@/lib/notifications/find-notification-outbox";
import { OwnerProfile } from "../../(tabs)/ui/profile/OwnerProfile";
import { PanelGrid } from "../../(tabs)/ui/navigation/PanelGrid";
import { NotificationForm } from "./ui/form/NotificationForm";
import { NotificationFormSkeleton } from "./ui/form/NotificationFormSkeleton";

export const metadata: Metadata = {
  title: "Nueva notificación | Punteko",
};

export default function NewNotificationPage() {
  return (
    <>
      <Header>
        <div className="hidden lg:block">
          <Suspense
            fallback={
              <span
                aria-hidden="true"
                className="m-0.5 block size-10 rounded-full bg-surface"
              />
            }
          >
            <OwnerProfile />
          </Suspense>
        </div>
      </Header>
      <PanelGrid>
        <main className="mx-auto flex w-full max-w-122 flex-col gap-6 px-5 pt-2 pb-8 lg:mx-0 lg:pt-8 xl:max-w-none">
          <h1 className="font-display text-[32px] leading-9 font-semibold tracking-display text-text">
            Nueva notificación
          </h1>
          <Suspense fallback={<NotificationFormSkeleton />}>
            <NewNotification />
          </Suspense>
        </main>
      </PanelGrid>
    </>
  );
}

async function NewNotification() {
  const { outbox, business } = await findNotificationOutbox();
  const now = new Date();

  if (outbox.blockedReason(now)) {
    redirect("/dashboard/notifications");
  }

  return (
    <ResetOnVisit>
      <NotificationForm
        recipientCount={outbox.recipientCount}
        businessName={business.name}
        logoUrl={business.logoUrl}
        today={todayInMadrid(now)}
      />
    </ResetOnVisit>
  );
}
