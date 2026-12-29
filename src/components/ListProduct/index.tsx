import { Product, Site, getLocalizedContent } from "@venuecms/sdk-next";
import { useLocale } from "next-intl";

import { Link } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { VenueImage } from "@/components/VenueImage";
import { Skeleton, SkeletonLine } from "@/components/ui/Input/Skeleton";

export const ListProduct = ({
  product,
  site,
  featured,
  zoomOnHover,
  className,
}: {
  product: Product;
  site: Site;
  featured?: boolean;
  // Scale the image up slightly (102%, over 1s) on hover
  zoomOnHover?: boolean;
  className?: string;
}) => {
  const locale = useLocale();

  const { content } = getLocalizedContent(product?.localizedContent, locale);

  // The product's variant types (e.g. "lp/cd"), in their set order, without repeats
  const variantTypes = [
    ...new Set(
      [...(product.variants ?? [])]
        .sort((a, b) => a.order - b.order)
        .map((variant) => variant.productType?.type)
        .filter((type): type is string => !!type),
    ),
  ];

  return (
    <div
      className={cn(
        "flex break-inside-avoid flex-col gap-2 pb-8 md:px-16 md:pb-16",
        className,
      )}
    >
      <div className="w-full sm:w-auto sm:max-w-full md:pb-3">
        <Link
          href={`/shop/${product.slug}`}
          className={cn(
            zoomOnHover &&
              "block transition-transform duration-1000 hover:scale-[1.02] motion-reduce:transition-none",
          )}
        >
          <VenueImage image={product.image} aspect="square" />
        </Link>
      </div>
      <div className="font-content text-sm text-primary hover:translate-y-0.5">
        <Link href={`/shop/${product.slug}`}>{content.title}</Link>
        {/* The space lets the format wrap on its own; without one, the last word
            of the title and the (unbreakable) format move to the next line together */}
        {variantTypes.length ? " " : null}
        {variantTypes.length ? (
          <span className="whitespace-nowrap pl-[5ch] text-secondary opacity-60">
            {variantTypes.join("/")}
          </span>
        ) : null}
      </div>
      <div className="flex flex-col md:pl-8">
        {product.author ? (
          <div className="font-content text-sm text-secondary">
            {product.author}
          </div>
        ) : null}
      </div>
    </div>
  );
};

// Matches ListProduct: square image, title, author
export const ListProductSkeleton = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "flex break-inside-avoid flex-col gap-2 pb-8 md:px-16 md:pb-16",
        className,
      )}
    >
      <div className="w-full sm:w-auto sm:max-w-full md:pb-3">
        <Skeleton className="aspect-square h-auto" />
      </div>
      <SkeletonLine className="w-[16ch] font-content text-sm" />
      <div className="flex flex-col md:pl-8">
        <SkeletonLine className="w-[11ch] font-content text-sm" />
      </div>
    </div>
  );
};
