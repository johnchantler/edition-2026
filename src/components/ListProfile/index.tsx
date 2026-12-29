import {
  type Event,
  Profile,
  type Site,
  VenueContent,
  VenueImage,
  getLocalizedContent,
} from "@venuecms/sdk-next";
import { useLocale } from "next-intl";

import { Link } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { LocationDisplay } from "@/components/LocationLinkSimple";
import { formatDateRange, renderedStyles } from "@/components/utils";
import { contentHandlers } from "@/components/utils/contentHandlers";

import { ScaleToFill } from "./ScaleToFill";

// Plain paragraphs separated by space, without the indents used elsewhere
const descriptionStyles = {
  ...renderedStyles,
  p: "font-content text-primary text-sm md:text-base",
};

// One artist: a large 16:9 image. On small screens a static image edge to edge;
// from md up set in from the left, and scrolling pins it and grows it to fill the
// screen (ScaleToFill). The name, description and upcoming events follow below.
export const ListProfile = ({
  profile,
  events = [],
  site,
  className,
}: {
  profile: Profile;
  // The artist's upcoming events, soonest first
  events?: Event[];
  site: Site;
  className?: string;
}) => {
  const locale = useLocale();

  const { content } = getLocalizedContent(profile?.localizedContent, locale);
  const href = `/artists/${profile.slug}`;
  // Small screens: edge to edge, out through the page margin (px-4, sm:px-2 on the
  // body). From md: set in from the left.
  const restingBox = "-mx-4 sm:-mx-2 md:mx-0 md:ml-[17%] md:w-[52%]";

  return (
    <article className={className}>
      {profile.image ? (
        <ScaleToFill
          className={restingBox}
          media={
            <Link href={href} className="relative block w-full overflow-hidden">
              {/* Loading tile shown behind the image until it loads */}
              <div className="absolute inset-0 animate-pulse bg-card" />
              <div className="relative">
                <VenueImage
                  image={profile.image}
                  aspect="video"
                  props={{
                    // Shown full screen once grown, so ask for a full-width,
                    // higher-quality file (85 is allowed in next.config.ts)
                    sizes: "100vw",
                    quality: 85,
                    placeholder: "empty",
                  }}
                />
              </div>
            </Link>
          }
        />
      ) : null}

      {/* Three columns below the image: name, description, upcoming events. The
          description is up to 60ch wide; the other columns share the rest. */}
      <div className="grid gap-8 pb-16 pt-8 font-content text-sm text-primary md:text-base lg:grid-cols-[minmax(0,18fr)_minmax(0,18fr)_minmax(0,60ch)_minmax(0,7fr)_minmax(0,22fr)_minmax(0,7fr)] lg:gap-0 lg:pb-24 lg:pt-12">
        <Link
          href={href}
          className="hover:text-secondary lg:col-start-2 lg:pr-6"
        >
          {content.title}
        </Link>
        <VenueContent
          className="flex max-w-[60ch] flex-col gap-6 lg:col-start-3"
          content={content}
          contentStyles={descriptionStyles}
          components={contentHandlers}
        />
        {events.length ? (
          <ul className="flex flex-col gap-2 lg:col-start-5">
            {events.map((event) => (
              <ArtistEvent key={event.id} event={event} site={site} />
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
};

// One upcoming event: the date and the location name on one line, linking to the
// event page
const ArtistEvent = ({ event, site }: { event: Event; site: Site }) => {
  const isCancelled = event.publishState === "CANCELLED";

  return (
    <li className={cn(isCancelled && "line-through opacity-20")}>
      <Link
        href={`/events/${event.slug}`}
        className="flex gap-3 hover:text-secondary"
      >
        <span>
          {formatDateRange({
            start: event.startDate,
            end: event.endDate,
            withTime: false,
            template: "d.M",
            timeZone: site.timeZone!,
          })}
        </span>
        {event.location ? <LocationDisplay location={event.location} /> : null}
      </Link>
    </li>
  );
};
