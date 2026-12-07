import { getProfiles, getSite } from "@venuecms/sdk-next";

import { Link } from "@/lib/i18n";

import { ListProfile } from "@/components/ListProfile";

export async function ProfilesContent() {
  const [{ data: profiles }, { data: site }] = await Promise.all([
    getProfiles({ limit: 299, dir: "desc" }),
    getSite(),
  ]);

  if (!site) return null;

  return (
    <section className="py-20">
      {/* artist-grid: right-hand names flip to the right edge (globals.css) */}
      <div className="artist-grid grid grid-cols-3 md:grid-cols-6 lg:grid-cols-8">
        {profiles?.records.map((profile) => (
          <ListProfile key={profile.slug} profile={profile} />
        ))}
      </div>
    </section>
  );
}
