import { getProducts, getSite } from "@venuecms/sdk-next";

import { Link } from "@/lib/i18n";

import { ListProduct } from "@/components/ListProduct";
import { RevealOnView } from "@/components/RevealOnView";

export async function ProductsContent() {
  const [{ data: products }, { data: site }] = await Promise.all([
    getProducts({ limit: 3 }),
    getSite(),
  ]);

  if (!site) return null;

  const topProducts = products?.records.slice(0, 24);
  const moreProducts = products?.records.slice(4);

  return (
    <section className="py-20">
      <div className="grid grid-cols-1 gap-8 sm:max-w-full sm:grid-cols-3">
        {topProducts?.length
          ? topProducts.map((product, i) => (
              // Slide up into view, staggered across the row
              <RevealOnView key={product.slug} delay={i * 120}>
                <ListProduct
                  featured={true}
                  zoomOnHover
                  product={product}
                  site={site}
                />
              </RevealOnView>
            ))
          : "No products found"}
      </div>
      {moreProducts?.length ? (
        <div className="grid grid-cols-2 gap-8 sm:max-w-full lg:grid-cols-[repeat(4,minmax(1rem,32rem))] xl:grid-cols-[repeat(6,minmax(1rem,32rem))]">
          {moreProducts.map((product) => (
            <ListProduct
              key={product.slug}
              zoomOnHover
              product={product}
              site={site}
            />
          ))}
        </div>
      ) : null}
      <div className="w-full grid-cols-3">
        <Link
          className="flex w-full justify-center font-content text-sm text-primary hover:translate-y-0.5 hover:text-secondary sm:relative sm:flex-row"
          href="/shop"
        >
          [ see all fönstret releases ]
        </Link>
      </div>
    </section>
  );
}
