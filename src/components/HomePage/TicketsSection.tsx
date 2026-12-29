import { Suspense } from "react";

import { ErrorBoundary } from "@/components/utils/ErrorBoundary";

import { TicketsError } from "./ErrorFallbacks";
import { TicketsSkeleton } from "./LoadingSkeletons";
import { TicketsContent } from "./TicketsContent";

export function TicketsSection() {
  return (
    <ErrorBoundary fallback={<TicketsError />}>
      <Suspense fallback={<TicketsSkeleton />}>
        <TicketsContent />
      </Suspense>
    </ErrorBoundary>
  );
}
