import { type Event, type Profile, getEvents, getSite } from "@venuecms/sdk-next";

import { ListProfile } from "@/components/ListProfile";

// The API caps a page at 100 records
const EVENTS_PAGE_SIZE = 100;
const MAX_EVENT_PAGES = 5;

async function getUpcomingEvents(): Promise<Event[]> {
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
  ];
}

export async function ProfilesContent() {
  const [events, { data: site }] = await Promise.all([
    getUpcomingEvents(),
    getSite(),
  ]);

  if (!site) return null;

  // Artists on upcoming events, each once, in order of their next event
  const profiles = new Map<string, Profile>();
  for (const event of events) {
    for (const { profile } of event.artists ?? []) {
      if (profile && !profiles.has(profile.slug)) {
        profiles.set(profile.slug, profile);
      }
    }
  }

  if (!profiles.size) return null;

  return (
    <section className="py-20">
      {/* artist-grid: right-hand names flip to the right edge (globals.css) */}
      <div className="artist-grid grid grid-cols-3 md:grid-cols-6 lg:grid-cols-8">
        {[...profiles.values()].map((profile) => (
          <ListProfile key={profile.slug} profile={profile} />
        ))}
      </div>
    </section>
  );
}
