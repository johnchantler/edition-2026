import { TZDate } from "@date-fns/tz";
import {
  type Event,
  type TicketOnEvent,
  getLocalizedContent,
  getSite,
} from "@venuecms/sdk-next";
import { format } from "date-fns";
import { getLocale } from "next-intl/server";

import { Link } from "@/lib/i18n";

import { RevealOnView } from "@/components/RevealOnView";
import { formatDateRange } from "@/components/utils";

import { TICKETS_GRID } from "./ticketsGrid";
import { getUpcomingEvents } from "./upcomingEvents";

// A ticket's identity across events: the festival pass is attached to every event,
// with the same link
const ticketKey = (ticket: TicketOnEvent) =>
  ticket.externalLink ?? `${ticket.name}|${ticket.price}|${ticket.currency}`;

// Tickets you can buy online (the buttons) first, then the rest ("on the door"),
// each group in the order set in Venue
const byOrder = (a: TicketOnEvent, b: TicketOnEvent) =>
  Number(!a.externalLink) - Number(!b.externalLink) ||
  (a.order ?? 0) - (b.order ?? 0);

// Upcoming events and their tickets. Events spanning more than one day (the
// festival) come first, without a date, with their tickets (the festival pass);
// tickets they offer aren't repeated on the single events.
export async function TicketsContent() {
  const [events, { data: site }, locale] = await Promise.all([
    getUpcomingEvents(),
    getSite(),
    getLocale(),
  ]);

  if (!site) return null;
  const timeZone = site.timeZone!;

  const day = (date: string) =>
    format(new TZDate(date, timeZone), "yyyy-MM-dd");
  const withTickets = events.filter(
    (event) => event.publishState !== "CANCELLED" && event.tickets?.length,
  );
  const festivals = withTickets.filter(
    (event) => day(event.startDate) !== day(event.endDate),
  );
  const festivalTickets = new Set(
    festivals.flatMap((event) => event.tickets!.map(ticketKey)),
  );

  const rows = [
    ...festivals.map((event) => ({
      event,
      festival: true,
      tickets: [...event.tickets!].sort(byOrder),
    })),
    ...withTickets
      .filter((event) => !festivals.includes(event))
      .map((event) => ({
        event,
        festival: false,
        tickets: event
          .tickets!.filter((ticket) => !festivalTickets.has(ticketKey(ticket)))
          .sort(byOrder),
      })),
  ].filter(({ tickets }) => tickets.length);

  if (!rows.length) return null;

  return (
    // The last thing on the page, at least a screen tall: scrolling stops with the
    // section's top at the top of the screen, never further. The rows are centred,
    // so the space above and below them is even; from md up the top padding also
    // clears the sticky navigation (3.5rem), so they centre in the space below it.
    // Linkable as #tickets (the loading placeholder carries the same id, so a link
    // lands in the right place while it loads).
    <section
      id="tickets"
      className="flex min-h-svh flex-col justify-center py-16 md:pt-[7.5rem]"
    >
      {/* Each row slides up into view the first time it scrolls on screen,
          staggered down the list like the homepage products */}
      <div className="flex flex-col gap-10 font-content text-sm text-primary md:text-base lg:gap-14">
        {rows.map(({ event, festival, tickets }, i) => {
          const { content } = getLocalizedContent(
            event.localizedContent,
            locale,
          );
          const href = `/events/${event.slug}`;

          return (
            <RevealOnView
              key={event.id}
              delay={i * 120}
              className={TICKETS_GRID}
            >
              <Link href={href} className="hover:text-secondary lg:col-start-2">
                {festival
                  ? null
                  : formatDateRange({
                      start: event.startDate,
                      end: event.endDate,
                      withTime: false,
                      template: "d.M",
                      timeZone,
                    })}
              </Link>
              <Link href={href} className="hover:text-secondary lg:pr-12">
                {content.title}
              </Link>
              {/* Small screens: the row gap plus mt-2 matches the gap-4 between
                  ticket lines, so a button sits as far below the title as the
                  next line sits below it */}
              <ul className="mt-2 flex flex-col gap-4 lg:mt-0 lg:whitespace-nowrap">
                {tickets.map((ticket) => (
                  <TicketLine key={ticketKey(ticket)} ticket={ticket} />
                ))}
              </ul>
            </RevealOnView>
          );
        })}
      </div>
    </section>
  );
}

// "150 SEK on the door"; a ticket bought online is a filled button linking
// out: "buy advance tickets ~ 100 SEK"
const TicketLine = ({ ticket }: { ticket: TicketOnEvent }) => {
  const price =
    ticket.price > 0 ? (
      <>
        {ticket.price}
        {ticket.currency ? (
          <span className="normal-case"> {ticket.currency.toUpperCase()}</span>
        ) : null}
      </>
    ) : (
      "free entry"
    );

  return (
    <li>
      {ticket.externalLink ? (
        <a
          href={ticket.externalLink}
          target="_blank"
          rel="noopener noreferrer"
          // Filled button, outlined on hover. On wide screens, negative margins
          // equal to the padding keep its text lined up with plain ticket lines
          // and with the event beside it; on small screens it sits inside the
          // page margin.
          className="inline-block border border-primary bg-primary px-4 py-2 text-background transition-colors hover:bg-transparent hover:text-primary lg:-mx-4 lg:-my-2"
        >
          buy {ticket.name} ~ {price}
        </a>
      ) : (
        <>
          {price} {ticket.name}
        </>
      )}
    </li>
  );
};
