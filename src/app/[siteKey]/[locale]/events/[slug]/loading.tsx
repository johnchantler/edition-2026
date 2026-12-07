import { ColumnFull, TwoColumnLayout } from "@/components/layout";
import {
  Skeleton,
  SkeletonLine,
  SkeletonParagraphs,
} from "@/components/ui/Input/Skeleton";

// Mirrors the Event component: title, date + location, tickets, content, image
export default function Loading() {
  return (
    <TwoColumnLayout className="overflow-hidden">
      <ColumnFull>
        <div>
          <div className="md:pl-16">
            <SkeletonLine className="w-[20ch]" />
          </div>
          <div className="flex flex-col gap-0 md:flex-row md:gap-8 md:pl-16">
            <SkeletonLine className="w-[16ch]" />
            <SkeletonLine className="w-[10ch]" />
          </div>
        </div>
        <div className="flex flex-wrap gap-8 md:pl-16">
          <SkeletonLine className="w-[14ch]" />
        </div>
        <SkeletonParagraphs
          paragraphs={3}
          className="max-w-[48rem] md:pl-24 md:pt-6"
        />
        <div className="md:m-auto md:w-2/3 md:pt-12">
          <Skeleton className="aspect-video h-auto" />
        </div>
      </ColumnFull>
    </TwoColumnLayout>
  );
}
