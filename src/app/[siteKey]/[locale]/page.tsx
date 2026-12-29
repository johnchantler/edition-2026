import { getLocalizedMetadata } from "@/lib";
import { Params } from "@/types";
import { getSite } from "@venuecms/sdk-next";

import { EventsSection } from "@/components/HomePage/EventsSection";
import { FeaturedEventsSection } from "@/components/HomePage/FeaturedEventsSection";
import { HomeBackground } from "@/components/HomePage/HomeBackground";
import { ProductsSection } from "@/components/HomePage/ProductsSection";
import { ProfilesSection } from "@/components/HomePage/ProfilesSection";
import { TicketsSection } from "@/components/HomePage/TicketsSection";
import { setupSSR } from "@/components/utils";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<Params>;
}) => {
  const { locale } = await params;
  await setupSSR({ params });

  const { data: site } = await getSite();
  if (!site) {
    return {};
  }

  const metadata = getLocalizedMetadata({
    locale,
    site,
    overrides: {
      content: site.description ?? undefined,
    },
  });

  return metadata;
};

const Home = async ({ params }: { params: Promise<Params> }) => {
  await setupSSR({ params });
  const { locale } = await params;

  return (
    <>
      <HomeBackground />
      <FeaturedEventsSection locale={locale} />
      <EventsSection locale={locale} />
      <ProductsSection />
      <ProfilesSection />
      <TicketsSection />
    </>
  );
};

export default Home;
