import { Site } from "@venuecms/sdk-next";

import { cn } from "@/lib/utils";

import { VenueImage } from "@/components/VenueImage";

import { HomeLink } from "./HomeLink";

export const SiteLogo = ({
  className,
  site,
}: {
  className?: string;
  site: Site;
}) => {
  const { name, image } = site;

  const headerImage = image ? (
    <VenueImage image={image} className="h-full max-h-12 w-full md:max-h-16" />
  ) : null;

  return headerImage ? (
    <HomeLink>{headerImage}</HomeLink>
  ) : (
    <h1 className={cn("text-nav", className)}>
      <HomeLink>{name}</HomeLink>
    </h1>
  );
};
