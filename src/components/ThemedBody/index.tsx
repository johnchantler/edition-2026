import { getSite } from "@venuecms/sdk-next";
import { ThemeProvider } from "next-themes";
import { ReactNode } from "react";

// The site's main font is always its uploaded custom font, falling back to the
// system sans-serif. (The body-text "content" font is bundled locally; see globals.css.)
export const ThemedBody = async ({ children }: { children: ReactNode }) => {
  const { data: site } = await getSite();

  const templateSettings = (site?.settings?.publicSite?.template?.config ??
    {}) as { themeId: string };

  const { themeId = "default" } = templateSettings;

  return (
    <ThemeProvider attribute="class" forcedTheme={themeId}>
      <div
        className="flex min-h-screen flex-col"
        style={{
          fontFamily:
            'custom, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        }}
      >
        {site && (
          <style>
            {`
              @font-face {
                font-family: 'custom';
                src: url('/media/sites/${site.id}/fonts/custom.woff2') format('woff2');
                font-weight: normal;
                font-style: normal;
                font-display: swap;
              }
            `}
          </style>
        )}
        {children}
      </div>
    </ThemeProvider>
  );
};
