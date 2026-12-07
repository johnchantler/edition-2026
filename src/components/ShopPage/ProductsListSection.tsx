import { Suspense } from "react";

import { ListProductSkeleton } from "@/components/ListProduct";
import { ErrorBoundary } from "@/components/utils/ErrorBoundary";

import { ProductsListContent } from "./ProductsListContent";

function ProductsListError() {
  return (
    <section className="py-20">
      <p className="text-secondary">
        Unable to load products. Please try refreshing the page.
      </p>
    </section>
  );
}

// Mirrors ProductsListContent: grid of featured products
export function ProductsListSkeleton() {
  return (
    <section className="py-20">
      <div className="grid gap-2 pb-20 sm:max-w-full lg:grid-cols-2 xl:grid-cols-2">
        {[1, 2, 3, 4].map((i) => (
          <ListProductSkeleton key={i} />
        ))}
      </div>
    </section>
  );
}

export function ProductsListSection({
  locale,
  currentPage,
}: {
  locale: string;
  currentPage: number;
}) {
  return (
    <ErrorBoundary fallback={<ProductsListError />}>
      <Suspense fallback={<ProductsListSkeleton />}>
        <ProductsListContent locale={locale} currentPage={currentPage} />
      </Suspense>
    </ErrorBoundary>
  );
}
