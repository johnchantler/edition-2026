import { ReactNode } from "react";

import {
  ColumnFull,
  ColumnLeft,
  ColumnRight,
  TwoColumnLayout,
} from "../layout";

export const SiteHeaderDesktop = async ({
  logo,
  nav,
}: {
  logo: ReactNode;
  nav: ReactNode;
}) => {
  return (
    <header className="top-0 z-50 hidden min-h-14 items-center text-nav md:sticky md:flex lg:gap-40">
      {/* overflow-visible: the layout's default overflow-hidden would clip the
          search field, whose large text is taller than the one-line header row */}
      <TwoColumnLayout className="overflow-visible py-0 pt-0 md:py-0 lg:items-center lg:py-0">
        <ColumnFull className="flex w-full flex-row items-center justify-between">
          {logo} {nav}
        </ColumnFull>
      </TwoColumnLayout>
    </header>
  );
};
