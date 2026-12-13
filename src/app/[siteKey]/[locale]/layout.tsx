import { Params } from "@/types";
import { getSite } from "@venuecms/sdk-next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { Suspense } from "react";

import { QueryProvider } from "@/lib/providers/QueryProvider";
import { VenueProvider } from "@/lib/utils/VenueProvider";

import { NavigationProgress } from "@/components/NavigationProgress";
import { SearchProvider } from "@/components/Search/provider";
import { SearchResultsLayout } from "@/components/SearchResults";
import { SiteHeader } from "@/components/SiteHeader";
import { ThemedBody } from "@/components/ThemedBody";
import { setupSSR } from "@/components/utils";

import "../../globals.css";
import Loading from "./loading";

const LayoutContent = async ({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<Params>;
}) => {
  const { locale, siteKey } = await params;
  await setupSSR({ params });
  const messages = await getMessages();

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <QueryProvider>
        <VenueProvider siteKey={siteKey}>
          <SearchProvider>
            <Suspense fallback={null}>
              <NavigationProgress />
            </Suspense>
            <Suspense fallback={<Loading />}>
              <ThemedBody>
                <SiteHeader />
                <SearchResultsLayout>{children}</SearchResultsLayout>
              </ThemedBody>
            </Suspense>
          </SearchProvider>
        </VenueProvider>
      </QueryProvider>
    </NextIntlClientProvider>
  );
};

const RootLayout = async ({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<Params>;
}>) => {
  // Put the theme class on <html> in the server render. next-themes only adds it
  // from a script inside the streamed content, so without this the first paint uses
  // the unthemed (near-black) background, which iOS Safari keeps for the overscroll
  // area above the page.
  await setupSSR({ params });
  const { data: site } = await getSite();
  const { themeId = "default" } = (site?.settings?.publicSite?.template?.config ??
    {}) as { themeId?: string };

  return (
    <html className={themeId} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="font-base m-auto bg-background px-2 text-xxl font-regular lowercase text-primary antialiased sm:max-w-[96rem] sm:px-2">
        <Suspense fallback={<Loading />}>
          <LayoutContent params={params}>{children}</LayoutContent>
        </Suspense>
      </body>
    </html>
  );
};

export default RootLayout;
