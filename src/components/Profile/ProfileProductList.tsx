import { getProfileProducts, getSite } from "@venuecms/sdk-next";

import { EventsList, ListEvent } from "@/components/EventList";
import { SkeletonLine } from "@/components/ui/Input/Skeleton";

import { ListProduct, ProductsList } from "../ProductsList";

export const ProfileProductList = async ({
  header,
  slug,
  filter,
}: {
  header: string;
  slug: string;
  filter?: { upcoming?: boolean; lt?: number; dir?: "asc" | "desc" };
}) => {
  const [{ data: products }, { data: site }] = await Promise.all([
    getProfileProducts({ slug, limit: 60, ...filter }),
    getSite(),
  ]);

  if (!site) {
    return null;
  }

  return products?.records.length ? (
    <div className="flex flex-col gap-0">
      <h2 className="z-50 m-0 py-0 pl-8 text-muted md:pl-16">( {header} )</h2>
      <ProductsList>
        {products.records.map((product) => (
          <ListProduct product={product} site={site} />
        ))}
      </ProductsList>
    </div>
  ) : null;
};

// Mirrors ProfileProductList: header, then author + title + format rows
export const ProfileProductListSkeleton = ({
  numElements = 2,
}: {
  numElements?: number;
}) => {
  return (
    <div className="flex flex-col gap-0">
      <div className="pl-8 md:pl-16">
        <SkeletonLine className="w-[12ch]" />
      </div>
      <ProductsList>
        {Array.from({ length: numElements }).map((_, index) => (
          <div key={index} className="flex flex-col gap-0 md:flex-row md:gap-4">
            <SkeletonLine className="w-[10ch]" />
            <SkeletonLine className={index % 2 ? "w-[12ch]" : "w-[16ch]"} />
            <SkeletonLine className="w-[4ch]" />
          </div>
        ))}
      </ProductsList>
    </div>
  );
};
