import {
  type Event,
  type Profile,
  getProfile,
  getSite,
} from "@venuecms/sdk-next";

import { ListProfile } from "@/components/ListProfile";

import { getUpcomingEvents } from "./upcomingEvents";

export async function ProfilesContent() {
  const [events, { data: site }] = await Promise.all([
    getUpcomingEvents(),
    getSite(),
  ]);

  if (!site) return null;

  // Artists on upcoming events, each once, in order of their next event, with
  // their own upcoming events alongside
  const profiles = new Map<string, Profile>();
  const eventsByArtist = new Map<string, Event[]>();
  for (const event of events) {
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
