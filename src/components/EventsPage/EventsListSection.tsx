import { Suspense } from "react";

import { EventsListArtist } from "@/components/EventListArtist";
import {
  ColumnFull,
  ColumnLeft,
  ColumnRight,
  TwoColumnLayout,
} from "@/components/layout";
import { SkeletonLine } from "@/components/ui/Input/Skeleton";
import { ErrorBoundary } from "@/components/utils/ErrorBoundary";

import { EventsListContent } from "./EventsListContent";

function EventsListError() {
  return (
    <TwoColumnLayout>
      <ColumnLeft className="text-sm text-secondary" />
      <ColumnRight>
        <p className="text-secondary">
          Unable to load events. Please try refreshing the page.
        </p>
      </ColumnRight>
    </TwoColumnLayout>
  );
}

const EVENT_TITLE_WIDTHS = [
  "w-[14ch]",
  "w-[20ch]",
  "w-[11ch]",
  "w-[17ch]",
  "w-[9ch]",
  "w-[22ch]",
  "w-[13ch]",
  "w-[18ch]",
];

// Mirrors EventsListContent: page title, then date + artists/title rows
export function EventsListSkeleton() {
  return (
    <TwoColumnLayout>
      <ColumnFull className="gap-0">
        <div className="pl-8 md:pl-16">
          <SkeletonLine className="w-[16ch]" />
        </div>
        <EventsListArtist className="gap-y-12">
          {EVENT_TITLE_WIDTHS.map((width) => (
            <div
              key={width}
              className="flex flex-col gap-0 md:flex-row md:gap-4"
            >
              <SkeletonLine className="w-[4ch]" />
              <SkeletonLine className={width} />
            </div>
          ))}
        </EventsListArtist>
      </ColumnFull>
    </TwoColumnLayout>
  );
}

export function EventsListSection({ locale }: { locale: string }) {
  return (
    <ErrorBoundary fallback={<EventsListError />}>
      <Suspense fallback={<EventsListSkeleton />}>
        <EventsListContent locale={locale} />
      </Suspense>
    </ErrorBoundary>
  );
}
