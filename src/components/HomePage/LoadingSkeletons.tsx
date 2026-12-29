import { EventsList } from "@/components/EventList";
import { ListProductSkeleton } from "@/components/ListProduct";
import { ColumnFull, TwoColumnLayout } from "@/components/layout";
import {
  Skeleton,
  SkeletonLine,
  SkeletonParagraphs,
} from "@/components/ui/Input/Skeleton";

import { TICKETS_GRID } from "./ticketsGrid";

// Each skeleton mirrors the layout of its *Content component.

// FeaturedEventsContent → EventFeatured (one event)
export function FeaturedEventsSkeleton() {
  return (
    <div className="flex flex-col">
      {/* Desktop layout */}
      <TwoColumnLayout className="hidden md:flex">
        <ColumnFull className="gap-0">
          <div className="pl-8 md:pl-16">
            <SkeletonLine className="w-[18ch]" />
            <SkeletonLine className="w-[24ch]" />
          </div>
          <div className="flex flex-col gap-8 pt-6">
            <SkeletonParagraphs className="max-w-[48rem] md:pl-24 md:pt-6" />
            <div className="md:m-auto md:w-2/3 md:pt-12">
              <Skeleton className="aspect-video h-auto" />
            </div>
            <div className="flex flex-col gap-0 pl-8 md:pl-16">
              <SkeletonLine className="w-[14ch]" />
              <SkeletonLine className="w-[10ch]" />
            </div>
          </div>
        </ColumnFull>
      </TwoColumnLayout>

      {/* Mobile layout */}
      <div className="flex pt-8 md:hidden">
        <div className="flex w-full flex-col gap-0">
          <SkeletonLine className="w-[16ch]" />
          <SkeletonLine className="w-[18ch]" />
          <Skeleton className="aspect-video h-auto" />
          <SkeletonParagraphs className="pt-6" />
        </div>
      </div>
    </div>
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
  "w-[10ch]",
  "w-[15ch]",
];

// EventsContent: upcoming events (date + title rows) and the site description
export function EventsSkeleton() {
  return (
    <TwoColumnLayout>
      <ColumnFull>
        <section className="flex flex-col gap-3">
          <EventsList>
            {EVENT_TITLE_WIDTHS.map((width) => (
              <div
                key={width}
                className="flex flex-col gap-0 md:flex-row md:gap-4"
              >
                <SkeletonLine className="w-[4ch]" />
                <SkeletonLine className={width} />
              </div>
            ))}
          </EventsList>
        </section>
        <div className="flex sm:hidden">
          <SkeletonParagraphs className="w-full max-w-[48rem]" />
        </div>
      </ColumnFull>
      <ColumnFull className="hidden sm:flex">
        <SkeletonParagraphs className="w-full max-w-[48rem]" />
      </ColumnFull>
    </TwoColumnLayout>
  );
}

// ProductsContent: three featured products and the "see all" link
export function ProductsSkeleton() {
  return (
    <section className="py-20">
      <div className="grid grid-cols-1 gap-8 sm:max-w-full sm:grid-cols-3">
        <ListProductSkeleton />
        <ListProductSkeleton />
        <ListProductSkeleton />
      </div>
      <SkeletonLine className="mx-auto w-[28ch] font-content text-sm" />
    </section>
  );
}

// ProfilesContent → ListProfile: a full-width image block per artist (resting size
// set in from the left from md up), then name, description and events below
export function ProfilesSkeleton() {
  return (
    <section className="py-20">
      <div className="flex flex-col">
        {Array.from({ length: 2 }).map((_, index) => (
          <div key={index}>
            {/* Reserves the full-width 16:9 block; from md up the placeholder
                sits at the image's resting size, set in from the left */}
            <div className="-mx-4 sm:-mx-2 md:mx-0 md:flex md:h-[56.25vw] md:items-center">
              <Skeleton className="aspect-video h-auto w-full md:ml-[17%] md:w-[52%]" />
            </div>
            <div className="grid gap-8 pb-16 pt-8 font-content text-sm md:text-base lg:grid-cols-[minmax(0,18fr)_minmax(0,18fr)_minmax(0,60ch)_minmax(0,7fr)_minmax(0,22fr)_minmax(0,7fr)] lg:gap-0 lg:pb-24 lg:pt-12">
              <SkeletonLine className="w-[16ch] lg:col-start-2" />
              <div className="flex flex-col gap-2 lg:col-start-3">
                <SkeletonLine className="w-full" />
                <SkeletonLine className="w-full" />
                <SkeletonLine className="w-2/3" />
              </div>
              <div className="flex flex-col gap-2 lg:col-start-5">
                <SkeletonLine className="w-full" />
                <SkeletonLine className="w-1/2" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// TicketsContent: the heading, then rows of date, event title and ticket lines
export function TicketsSkeleton() {
  return (
    <section className="flex flex-col gap-12 pb-48 pt-20 lg:gap-16">
      <div className={TICKETS_GRID}>
        <SkeletonLine className="w-[7ch] lg:col-start-2 lg:col-end-4" />
      </div>
      <div className="flex flex-col gap-10 font-content text-sm md:text-base lg:gap-14">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className={TICKETS_GRID}>
            <SkeletonLine className="w-[4ch] lg:col-start-2" />
            <SkeletonLine className="w-2/3" />
            <div className="flex flex-col gap-2">
              <SkeletonLine className="w-[20ch]" />
              <SkeletonLine className="w-[24ch]" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
