import { getEvents, getSite } from "@venuecms/sdk-next";

import { EventFeatured } from "@/components/EventFeatured";
import { VenueImage } from "@/components/VenueImage";

import { FadeOnScroll } from "./FadeOnScroll";

export async function FeaturedEventsContent({ locale }: { locale: string }) {
  const [{ data: featuredEvents }, { data: site }] = await Promise.all([
    getEvents({ limit: 6, featured: true }),
    getSite(),
  ]);

  if (!site) return null;

  const templateSettings = (site?.settings?.publicSite?.template?.config ??
    {}) as { showHeroImage?: boolean; noHeroOverlay?: boolean };
  const { showHeroImage, noHeroOverlay } = templateSettings;
  const webSiteSettings = site.webSites ? site.webSites[0] : undefined;

  return (
    <>
      {showHeroImage ? (
        <div className="w-vw absolute left-0 top-0 -z-30 h-svh w-screen bg-red-300">
          <VenueImage aspect="video" image={webSiteSettings?.image} />
          {noHeroOverlay ? null : (
            <div className="absolute left-0 top-0 h-full w-full bg-[#1F1C1F] bg-cover bg-center bg-no-repeat opacity-80">
              <div className="absolute inset-0 bg-[#1F1C1F]"></div>
            </div>
          )}
        </div>
      ) : null}
      {featuredEvents?.records.length ? (
        // Fixed in the centre of the viewport, fading out (not scrolling) over the first
        // half viewport of scrolling. The spacer holds a screen's height in the page
        // (pulled up behind the 3.5rem sticky desktop header) so the rest of the
        // homepage starts below it. The fixed layer ignores clicks except on the events
        // themselves, so it never blocks the content scrolling underneath.
        <div className="min-h-svh md:-mt-14">
          <FadeOnScroll className="pointer-events-none fixed inset-0 flex flex-col items-center justify-center gap-12">
            {featuredEvents.records.map((event) => (
              <EventFeatured
                key={event.id}
                event={event}
                site={site}
                className="pointer-events-auto"
              />
            ))}
          </FadeOnScroll>
        </div>
      ) : null}
    </>
  );
}
