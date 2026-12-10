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
  className,
}: {
  product: Product;
  site: Site;
  featured?: boolean;
  className?: string;
}) => {
  const locale = useLocale();

  const { content } = getLocalizedContent(product?.localizedContent, locale);

  return (
    <div
      className={cn(
        "flex break-inside-avoid flex-col gap-2 pb-8 md:px-16 md:pb-16",
        className,
      )}
    >
      <div className="w-full sm:w-auto sm:max-w-full md:pb-3">
        <Link href={`/shop/${product.slug}`}>
          <VenueImage image={product.image} aspect="square" />
        </Link>
      </div>
      <div className="text-balance font-content text-base text-primary hover:translate-y-0.5">
        <Link href={`/shop/${product.slug}`}>{content.title}</Link>
      </div>
      <div className="flex flex-col md:pl-8">
        {product.author ? (
          <div className="font-content text-base text-secondary">{product.author}</div>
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
      <SkeletonLine className="w-[16ch] font-content text-base" />
      <div className="flex flex-col md:pl-8">
        <SkeletonLine className="w-[11ch] font-content text-base" />
      </div>
    </div>
  );
};
