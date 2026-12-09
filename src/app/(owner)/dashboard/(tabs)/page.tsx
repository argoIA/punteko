import type { Metadata } from "next";
import { Suspense } from "react";
import { ListSkeleton } from "./list-skeleton";
import { NewCustomersList } from "./new-customers-list";
import { SectionCard } from "./section-card";
import { TodayActivityList } from "./today-activity-list";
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
        <h1 className="text-2xl font-semibold tracking-tight">Resumen de hoy</h1>
        <Suspense fallback={<p className="h-5" />}>
          <TodayDate />
        </Suspense>
      </hgroup>
      <Suspense fallback={<TodaySummarySkeleton />}>
        <TodaySummaryCards />
      </Suspense>
      <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr] lg:items-start">
        <SectionCard title="Actividad de hoy">
          <Suspense fallback={<ListSkeleton withIcon />}>
            <TodayActivityList />
          </Suspense>
        </SectionCard>
        <SectionCard title="Clientes nuevos de hoy">
          <Suspense fallback={<ListSkeleton />}>
            <NewCustomersList />
          </Suspense>
        </SectionCard>
      </div>
    </main>
  );
}
