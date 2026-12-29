import { type Event, getEvents } from "@venuecms/sdk-next";

// The API caps a page at 100 records
const EVENTS_PAGE_SIZE = 100;
const MAX_EVENT_PAGES = 5;

// Every upcoming event (up to 500), soonest first. Shared by the homepage artist
// and tickets sections; the SDK caches the requests, so they're made once.
export async function getUpcomingEvents(): Promise<Event[]> {
  const { data: first } = await getEvents({
    upcoming: true,
    limit: EVENTS_PAGE_SIZE,
    page: 0,
  });
  if (!first) return [];

  const pageCount = Math.min(
    Math.ceil(first.count / EVENTS_PAGE_SIZE),
    MAX_EVENT_PAGES,
  );
  const rest = await Promise.all(
    Array.from({ length: Math.max(pageCount - 1, 0) }, (_, i) =>
      getEvents({ upcoming: true, limit: EVENTS_PAGE_SIZE, page: i + 1 }),
    ),
  );

  return [
    ...first.records,
    ...rest.flatMap(({ data }) => data?.records ?? []),
  ].sort((a, b) => Date.parse(a.startDate) - Date.parse(b.startDate));
}
