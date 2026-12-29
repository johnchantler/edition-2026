import {
  type Event,
  type Profile,
  getEvents,
  getProfile,
  getSite,
} from "@venuecms/sdk-next";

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

  return [...first.records, ...rest.flatMap(({ data }) => data?.records ?? [])];
}

export async function ProfilesContent() {
  const [events, { data: site }] = await Promise.all([
    getUpcomingEvents(),
    getSite(),
  ]);

  if (!site) return null;

  // Artists on upcoming events, each once, in order of their next event, with
  // their own upcoming events alongside
  const sorted = [...events].sort(
    (a, b) => Date.parse(a.startDate) - Date.parse(b.startDate),
  );
  const profiles = new Map<string, Profile>();
  const eventsByArtist = new Map<string, Event[]>();
  for (const event of sorted) {
    for (const { profile } of event.artists ?? []) {
      if (!profile) continue;
      if (!profiles.has(profile.slug)) profiles.set(profile.slug, profile);
      const artistEvents = eventsByArtist.get(profile.slug) ?? [];
      if (!artistEvents.includes(event)) artistEvents.push(event);
      eventsByArtist.set(profile.slug, artistEvents);
    }
  }

  if (!profiles.size) return null;

  // Each artist's full profile, for the description shown under the image; falls
  // back to the copy embedded in the event if a fetch fails
  const fullProfiles = await Promise.all(
    [...profiles.values()].map(async (profile) => {
      const { data } = await getProfile({ slug: profile.slug });
      return data ?? profile;
    }),
  );

  return (
    <section className="py-20">
      <div className="flex flex-col">
        {fullProfiles.map((profile) => (
          <ListProfile
            key={profile.slug}
            profile={profile}
            events={eventsByArtist.get(profile.slug) ?? []}
            site={site}
          />
        ))}
      </div>
    </section>
  );
}
