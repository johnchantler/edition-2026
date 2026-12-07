import { Event } from "@/components";
import { getGenerateMetadata } from "@/lib";
import { Params } from "@/types";
import { getEvent, getSite } from "@venuecms/sdk-next";
import { notFound } from "next/navigation";

import { setupSSR } from "@/components/utils";

export const generateMetadata = getGenerateMetadata(getEvent);

const EventsPage = async ({
  params,
}: {
  params: Promise<{ slug: string } & Params>;
}) => {
  const { slug } = await params;
  await setupSSR({ params });

  const [{ data: event }, { data: site }] = await Promise.all([
    getEvent({ slug }),
    getSite(),
  ]);

  if (!event || !site) {
    notFound();
  }

  // Sub-event references don't include all fields (e.g. hasTime), so fetch them in full
  const subEvents = (
    await Promise.all(
      (event.relations?.children ?? []).map(({ slug }) => getEvent({ slug })),
    )
  )
    .map(({ data }) => data)
    .filter((subEvent) => !!subEvent);

  return <Event event={event} site={site} subEvents={subEvents} />;
};

export default EventsPage;
