import { cn } from "@/lib/utils";

export const ListSkeleton = ({
  numElements = 2,
  className,
}: {
  numElements?: number;
  className?: string;
}) => {
  return Array.from({ length: numElements }).map((_, index) => (
    <Skeleton key={index} className={cn("h-16", className)} />
  ));
};

// A block placeholder. For image placeholders pass an aspect class with h-auto,
// e.g. "aspect-square h-auto", or the default h-4 wins over the aspect ratio.
export const Skeleton = ({ className }: { className?: string }) => {
  return (
    <div className={cn("h-4 w-full bg-primary opacity-[3%]", className)} />
  );
};

// One line of text: a bar inside a normal line box, so it takes the height of
// the surrounding font size and line height. Set the width with className.
export const SkeletonLine = ({ className }: { className?: string }) => {
  return (
    <div className={cn("max-w-full", className)}>
      <span className="inline-block h-[0.7em] w-full bg-primary align-middle opacity-[3%]" />
    </div>
  );
};

// Rich content (VenueContent) paragraphs: body font at text-sm, matching
// renderedStyles.p. Wrap with the same layout classes as the VenueContent.
export const SkeletonParagraphs = ({
  paragraphs = 2,
  className,
}: {
  paragraphs?: number;
  className?: string;
}) => {
  return (
    <div className={cn("flex flex-col gap-6 font-content text-sm", className)}>
      {Array.from({ length: paragraphs }).map((_, index) => (
        <div key={index}>
          <SkeletonLine className="w-full" />
          <SkeletonLine className="w-full" />
          <SkeletonLine className="w-2/3" />
        </div>
      ))}
    </div>
  );
};
