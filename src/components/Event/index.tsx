import {
  Site,
  type Event as VenueEvent,
  getLocalizedContent,
} from "@venuecms/sdk-next";
import { VenueContent } from "@venuecms/sdk-next";
import { useLocale } from "next-intl";

import { Link } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { VenueImage } from "@/components/VenueImage";
import { contentHandlers } from "@/components/utils/contentHandlers";

import { EventsListArtist } from "../EventListArtist";
import { ListEventArtist } from "../EventListArtist";
import { LocationAddress, LocationLink } from "../LocationLink";
import { ProfileCompact } from "../ProfileCompact";
import { TicketList } from "../TicketList";
import {
  ColumnFull,
  ColumnLeft,
  ColumnRight,
  TwoColumnLayout,
  TwoSubColumnLayout,
} from "../layout";
import { formatDateRange } from "../utils";
import { renderedStyles } from "../utils/styles";

export const Event = ({
  event,
  site,
  subEvents: subEventsProp = [],
}: {
  event: VenueEvent;
  site: Site;
  subEvents?: VenueEvent[];
}) => {
  const locale = useLocale();
  const { location, artists, relations } = event;

  const { content } = getLocalizedContent(event?.localizedContent, locale);

  const isCancelled = event.publishState === "CANCELLED";
  const displayImage =
    event.image ??
    event.relations?.parents?.[0]?.image ??
    artists?.find((artist) => !!artist.profile?.image)?.profile.image;
  const parentEvent = event.relations?.parents?.[0]?.localizedContent?.[0];
  const subEvents = [...subEventsProp].sort((a, b) =>
    (a.startDate ?? "").localeCompare(b.startDate ?? ""),
  );

  return (
    <TwoColumnLayout className="overflow-hidden">
      <ColumnFull>
        <div>
          <div className="flex flex-col flex-wrap gap-0 md:flex-row md:gap-4 md:pl-16">
            <div className="text-nowrap">
              {parentEvent && (
                <div className="text-secondary hover:translate-y-0.5 hover:text-primary">
                  <Link href={`/events/${event.relations?.parents?.[0]?.slug}`}>
                    {parentEvent.title}
                  </Link>
                </div>
              )}

              <div className="gap-0 text-balance text-highlight first:pl-0 md:pl-16">
                {content.title}
              </div>
            </div>
          </div>
          <div
            className={cn(
              "flex flex-col gap-0 text-secondary md:flex-row md:gap-8 md:pl-16",
              isCancelled && "line-through opacity-40",
            )}
          >
            {formatDateRange({
              start: event.startDate,
              end: event.endDate,
              withTime: event.hasTime,
              timeZone: site.timeZone!,
            })}

            {location ? <LocationLink location={location} /> : null}
          </div>
          {isCancelled ? (
            <div className="px-8 pt-12 font-content text-sm text-error md:px-32">
              This event is cancelled
            </div>
          ) : null}
        </div>
        {!isCancelled && event.tickets ? (
          <TicketList tickets={event.tickets} />
        ) : null}
        {location ? <LocationAddress location={location} /> : null}

        <VenueContent
          className="flex max-w-[48rem] flex-col gap-6 md:pl-24 md:pt-6"
          content={content}
          contentStyles={renderedStyles}
          components={contentHandlers}
        />
        {displayImage ? (
          <div className="md:m-auto md:w-2/3 md:pt-12">
            <VenueImage image={displayImage} />
          </div>
        ) : null}
        {subEvents.length ? (
          <div className="flex flex-col gap-10 pt-12 md:pl-16">
            {subEvents.map((subEvent) => {
              const { content: subContent } = getLocalizedContent(
                subEvent.localizedContent,
                locale,
              );
              const subCancelled = subEvent.publishState === "CANCELLED";
              return (
                <div key={subEvent.id} className="flex flex-col">
                  {subEvent.startDate ? (
                    <div
                      className={cn(
                        "text-primary md:text-nowrap",
                        subCancelled && "line-through opacity-30",
                      )}
                    >
                      <Link href={`/events/${subEvent.slug}`}>
                        {formatDateRange({
                          start: subEvent.startDate,
                          end: subEvent.endDate ?? subEvent.startDate,
                          withTime: subEvent.hasTime,
                          timeZone: site.timeZone!,
                        })}
                      </Link>
                    </div>
                  ) : null}
                  <div
                    className={cn(
                      "text-balance text-highlight hover:translate-y-0.5 hover:brightness-150",
                      subCancelled && "line-through opacity-30",
                    )}
                  >
                    <Link href={`/events/${subEvent.slug}`}>
                      {subContent.title}
                    </Link>
                  </div>
                  {subCancelled ? (
                    <div className="pt-2 font-content text-base text-error">
                      Cancelled
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        ) : null}
        {artists.map(({ profile }) => (
          <ProfileCompact key={profile.slug} profile={profile} />
        ))}
      </ColumnFull>
    </TwoColumnLayout>
  );
};
