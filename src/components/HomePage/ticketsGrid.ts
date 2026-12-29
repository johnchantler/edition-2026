// Tickets section columns: gap, date, event, tickets, gap (stacked below lg). The
// shorter gap is on the left. Ticket lines don't wrap, so a long one runs into the
// right-hand gap. minmax(0, …) keeps every column the same width in every row
// (each row is its own grid, and a plain fr column grows to fit its content).
// Shared by TicketsContent and its loading skeleton.
export const TICKETS_GRID =
  "grid gap-2 lg:grid-cols-[minmax(0,15.5fr)_minmax(0,8fr)_minmax(0,34.5fr)_minmax(0,14fr)_minmax(0,28fr)] lg:gap-0";
