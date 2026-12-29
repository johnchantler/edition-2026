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

// One artist: a large 16:9 image, set in from the left on wider screens, with the
// name right-aligned beneath it. Scrolling pins it and grows the image to fill the
// screen (ScaleToFill); the name, description and upcoming events follow below the
// full-screen image.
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
  const restingBox = "w-full md:ml-[17%] md:w-[52%]";

  const caption = (
    <Link
      href={href}
      className="block text-right font-content text-sm text-primary hover:text-secondary md:text-base"
    >
      {content.title}
    </Link>
  );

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
                    sizes: "100vw",
                    placeholder: "empty",
                  }}
                />
              </div>
            </Link>
          }
          caption={caption}
        />
      ) : null}

      {/* Three columns below the image: name, description, upcoming events */}
      <div className="grid gap-8 pb-16 pt-8 font-content text-sm text-primary md:text-base lg:grid-cols-[18fr_18fr_28fr_7fr_22fr_7fr] lg:gap-0 lg:pb-24 lg:pt-12">
        <Link
          href={href}
          className="hover:text-secondary lg:col-start-2 lg:pr-6"
        >
          {content.title}
        </Link>
        <VenueContent
          className="flex flex-col gap-6 lg:col-start-3"
          content={content}
          contentStyles={descriptionStyles}
          components={contentHandlers}
        />
        {events.length ? (
          <ul className="flex flex-col gap-10 lg:col-start-5">
            {events.map((event) => (
              <ArtistEvent key={event.id} event={event} site={site} />
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
};

// One upcoming event: the date, then the title and the location beneath it, all
// linking to the event page
const ArtistEvent = ({ event, site }: { event: Event; site: Site }) => {
  const locale = useLocale();
  const { content } = getLocalizedContent(event.localizedContent, locale);
  const isCancelled = event.publishState === "CANCELLED";

  return (
    <li className={cn(isCancelled && "line-through opacity-20")}>
      <Link
        href={`/events/${event.slug}`}
        className="grid grid-cols-[3.5rem_1fr] hover:text-secondary"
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
        <span className="flex flex-col gap-6">
          <span>{content.title}</span>
          {event.location ? (
            <LocationDisplay location={event.location} />
          ) : null}
        </span>
      </Link>
    </li>
  );
};
