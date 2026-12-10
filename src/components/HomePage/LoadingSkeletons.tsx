import { EventsList } from "@/components/EventList";
import { ListProductSkeleton } from "@/components/ListProduct";
import { ColumnFull, TwoColumnLayout } from "@/components/layout";
import {
  Skeleton,
  SkeletonLine,
  SkeletonParagraphs,
} from "@/components/ui/Input/Skeleton";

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
      <div className="grid grid-cols-1 gap-8 pb-20 sm:max-w-full sm:grid-cols-3">
        <ListProductSkeleton />
        <ListProductSkeleton />
        <ListProductSkeleton />
      </div>
      <SkeletonLine className="mx-auto w-[28ch] font-content text-sm" />
    </section>
  );
}

// ProfilesContent → ListProfile: square tiles with no gaps, names at
// alternating heights (artist-grid / artist-name flip right-hand names, see globals.css)
export function ProfilesSkeleton() {
  return (
    <section className="py-20">
      <div className="artist-grid grid grid-cols-3 md:grid-cols-6 lg:grid-cols-8">
        {Array.from({ length: 24 }).map((_, index) => (
          <div key={index} className="group relative aspect-square">
            <Skeleton className="absolute inset-0 h-auto" />
            <SkeletonLine className="artist-name absolute left-4 w-3/5 font-content text-base group-odd:top-2 group-even:top-1/2" />
          </div>
        ))}
      </div>
    </section>
  );
}
