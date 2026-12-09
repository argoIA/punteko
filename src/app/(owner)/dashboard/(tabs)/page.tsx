import type { Metadata } from "next";
import { Suspense } from "react";
import { ActivityTableSkeleton } from "./activity-table-skeleton";
import { TodayActivityTable } from "./today-activity-table";
import { TodayDate } from "./today-date";
import { TodaySummaryCards } from "./today-summary-cards";
import { TodaySummarySkeleton } from "./today-summary-skeleton";

export const metadata: Metadata = {
  title: "Resumen | Punteko",
};

export default function TodayPage() {
  return (
    <main className="w-full px-5 py-8">
      <hgroup className="flex flex-col gap-1">
        <h1 className="font-display text-[32px] leading-9 font-semibold tracking-display text-text">Resumen de hoy</h1>
        <Suspense
          fallback={
            <span aria-hidden="true" className="flex h-5 items-center">
              <span className="h-3.5 w-36 animate-pulse rounded-field bg-surface" />
            </span>
          }
        >
          <TodayDate />
        </Suspense>
      </hgroup>
      <Suspense fallback={<TodaySummarySkeleton />}>
        <TodaySummaryCards />
      </Suspense>
      <section aria-labelledby="activity-title" className="mt-8 flex flex-col gap-3">
        <h2 id="activity-title" className="text-base font-semibold text-text">
          Actividad
        </h2>
        <Suspense fallback={<ActivityTableSkeleton />}>
          <TodayActivityTable />
        </Suspense>
      </section>
    </main>
  );
}
