import type { Metadata } from "next";
import { Suspense } from "react";
import { NotificationHistory } from "./ui/NotificationHistory";
import { NotificationHistorySkeleton } from "./ui/NotificationHistorySkeleton";
import { SendAction } from "./ui/SendAction";

export const metadata: Metadata = {
  title: "Notificaciones | Punteko",
};

export default function NotificationsPage() {
  return (
    <main className="flex w-full flex-col gap-6 px-5 py-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <h1 className="font-display text-[32px] leading-9 font-semibold tracking-display text-text">
          Notificaciones
        </h1>
        <div className="flex flex-col gap-2.5 lg:w-80">
          <Suspense
            fallback={
              <div
                aria-hidden="true"
                className="h-13 animate-pulse rounded-control bg-surface"
              />
            }
          >
            <SendAction />
          </Suspense>
        </div>
      </div>
      <Suspense fallback={<NotificationHistorySkeleton />}>
        <NotificationHistory />
      </Suspense>
    </main>
  );
}
