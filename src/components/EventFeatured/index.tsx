import {
  type Site,
  type Event as VenueEvent,
  getLocalizedContent,
} from "@venuecms/sdk-next";
import { useLocale } from "next-intl";

import { cn } from "@/lib/utils";

import { SweepLink } from "@/components/HomePage/SweepLink";

import { formatDateRange } from "../utils";

// A featured event on the homepage: just its title and date, both linking to the
// event page (with the background sweep), plus a note if it has been cancelled.
export const EventFeatured = ({
  event,
  site,
  className,
}: {
  event: VenueEvent;
  site: Site;
  className?: string;
}) => {
  const locale = useLocale();

  const { content } = getLocalizedContent(event?.localizedContent, locale);
  const isCancelled = event.publishState === "CANCELLED";

  const href = `/events/${event.slug}`;
  const date = formatDateRange({
    start: event.startDate,
    end: event.endDate,
    withTime: event.hasTime,
    timeZone: site.timeZone!,
    monthNames: true,
    locale,
  });

  return (
    <div className={cn("flex flex-col items-center gap-0 text-center", className)}>
      {/* Date first on mobile, title first from md up */}
      <div className="order-2 text-highlight transition-transform hover:translate-y-0.5 md:order-1">
        <SweepLink href={href}>{content.title}</SweepLink>
      </div>
      <div className="order-1 text-highlight md:order-2">
        <SweepLink href={href}>{date}</SweepLink>
      </div>
      {isCancelled ? (
        <div className="order-3 text-secondary">Cancelled</div>
      ) : null}
    </div>
  );
};
