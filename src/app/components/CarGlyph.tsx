// Small route marker (a glowing dot with a ring), drawn in a 24x14 box.
// SVG shapes only so it can sit inside another <svg>.
export default function CarGlyph({ className }: { className?: string }) {
  return (
    <g className={className}>
      <circle cx="12" cy="7" r="6" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
      <circle cx="12" cy="7" r="3" fill="currentColor" />
    </g>
  );
}
