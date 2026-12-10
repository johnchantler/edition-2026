// Full-bleed homepage background: ten concentric squares stepping evenly from the
// purple (#C730F1) at the edge to the page background (#989282) at the centre.
// The bands stretch to the viewport (preserveAspectRatio="none") so they stay
// rectangles framing the screen; the whole thing is fixed so it stays put on scroll.
const BAND_COLORS = [
  "#C730F1",
  "#C23BE5",
  "#BD46D8",
  "#B751CC",
  "#B25CC0",
  "#AD66B3",
  "#A871A7",
  "#A27C9B",
  "#9D878E",
  "#989282",
];

const BAND = 10; // each coloured band is 10 units deep; the centre square is 28 units
const SIZE = 2 * (BAND_COLORS.length - 1) * BAND + 28;

export const HomeBackground = () => (
  <svg
    aria-hidden
    className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    viewBox={`0 0 ${SIZE} ${SIZE}`}
    preserveAspectRatio="none"
    shapeRendering="crispEdges"
  >
    {BAND_COLORS.map((fill, i) => (
      <rect
        key={i}
        x={i * BAND}
        y={i * BAND}
        width={SIZE - 2 * i * BAND}
        height={SIZE - 2 * i * BAND}
        fill={fill}
      />
    ))}
  </svg>
);
