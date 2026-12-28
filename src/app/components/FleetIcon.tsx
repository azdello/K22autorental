type Kind = "hatch" | "sedan" | "suv" | "taxi";

// Body outlines for each category, drawn in a 72x36 box. Stroke only, so the
// card colour (currentColor) and glow come from CSS.
const BODY: Record<Kind, string> = {
  hatch:
    "M5 24v-4c0-2 1.2-3 3-3.4l8-1.6 7-6.4c.8-.7 1.8-1 3-1h13c1.6 0 3 .6 4.2 1.8L50 15l10 1.8c2 .4 3.2 1.600 3.200 3.600V24c0 .8-.6 1.400-1.400 1.400H60",
  sedan:
    "M5 24v-3.500c0-2 1.200-3.200 3.200-3.600l9.500-1.800 6.500-5.500c.8-.7 1.800-1 3-1h11c1.400 0 2.600.5 3.600 1.500l5.200 5.400 11 1.600c2 .3 3 1.500 3 3.500V24c0 .8-.6 1.400-1.400 1.400H67",
  suv:
    "M5 24v-5c0-1.800 1-3 2.800-3.400L14 14.200l2-5.600c.4-1.200 1.400-1.800 2.600-1.800H48c1.400 0 2.400.5 3.200 1.600L56 15l8.400 1.400c2 .3 3 1.500 3 3.500V24c0 .8-.6 1.400-1.400 1.400H64",
  taxi:
    "M5 24v-3.500c0-2 1.200-3.200 3.200-3.600l9.500-1.800 6.500-5.500c.8-.7 1.800-1 3-1h11c1.400 0 2.600.5 3.600 1.500l5.200 5.400 11 1.600c2 .3 3 1.500 3 3.500V24c0 .8-.6 1.400-1.400 1.400H67",
};

export default function FleetIcon({ kind, className }: { kind: Kind; className?: string }) {
  const rear = kind === "hatch" ? 17 : 18;
  return (
    <svg viewBox="0 0 72 36" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={BODY[kind]} />
      <path d="M22 25.400h28" />
      {kind === "suv" ? <path d="M19 9.600h27l4 5.400H17.600z" opacity=".6" /> : <path d={`M${rear + 7} 11.400l-4.500 4.600h11.500v-4.600zM37 11.400V16h13l-4-4.600z`} opacity=".6" />}
      {kind === "taxi" ? (
        <g>
          <rect x="31" y="3.400" width="10" height="3.800" rx="1.200" fill="currentColor" opacity=".9" />
          <path d="M36 7.200v1.400" />
        </g>
      ) : null}
      <circle cx="17" cy="25.400" r="5" fill="#0a0b0d" />
      <circle cx="55" cy="25.400" r="5" fill="#0a0b0d" />
      <circle cx="17" cy="25.400" r="1.800" />
      <circle cx="55" cy="25.400" r="1.800" />
    </svg>
  );
}
