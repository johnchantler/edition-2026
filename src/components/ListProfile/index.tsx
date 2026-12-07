import { Profile, VenueImage, getLocalizedContent } from "@venuecms/sdk-next";
import { useLocale } from "next-intl";

import { Link } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// A square grid tile: the artist's image, desaturated under an 80% background wash, with the
// name on top, allowed to spill past the tile.
export const ListProfile = ({
  profile,
  className,
}: {
  profile: Profile;
  className?: string;
}) => {
  const locale = useLocale();

  const { content } = getLocalizedContent(profile?.localizedContent, locale);

  return (
    <div
      className={cn(
        "group relative aspect-square odd:text-secondary even:text-primary",
        className,
      )}
    >
      <Link href={`/artists/${profile.slug}`} className="absolute inset-0">
        {profile.image ? (
          <div className="absolute inset-0">
            <div className="absolute inset-0 grayscale">
              {/* Loading tile shown behind the image until it loads */}
              <div className="absolute inset-0 animate-pulse bg-card" />
              <VenueImage
                image={profile.image}
                aspect="square"
                props={{
                  sizes:
                    "(min-width: 1024px) 12.5vw, (min-width: 768px) 17vw, 33vw",
                  placeholder: "empty",
                }}
              />
            </div>
            {/* 80% wash of the page background: looks like the image at 20% opacity, but the image stays solid */}
            <div className="absolute inset-0 bg-[color-mix(in_srgb,hsla(var(--background))_80%,transparent)]" />
          </div>
        ) : null}
        {/* The name floats above all images and may spill into neighbouring tiles and the
            next row; alternate tiles sit at different heights so neighbours' names don't collide */}
        <div
          className={cn(
            "artist-name absolute left-4 z-10 w-max max-w-[200%] text-balance font-content text-base group-odd:top-2 group-even:top-1/2 group-hover:text-highlight",
          )}
        >
          {content.title}
        </div>
      </Link>
    </div>
  );
};
