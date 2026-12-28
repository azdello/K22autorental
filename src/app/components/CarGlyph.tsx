// Side-profile car silhouette with windows and wheels, drawn in a 24x14 box.
// SVG shapes only (no wrapping <svg>) so it can sit inside another <svg>.
export default function CarGlyph({ className }: { className?: string }) {
  return (
    <g className={className}>
      <path
        d="M1.2 9.6c0-1.3.5-2 1.7-2.3l3.4-.9L9 3c.5-.7 1.1-1 2-1h4.2c.9 0 1.6.3 2.2.9l2.6 3.2 2 .5c1 .3 1.5 1 1.5 2.1v1.2c0 .5-.4.9-.9.9h-1.2a3 3 0 0 0-5.8 0H9.3a3 3 0 0 0-5.8 0H2.1c-.5 0-.9-.4-.9-.9z"
        fill="currentColor"
      />
      <path d="M9.7 3.6h2.5v2.7H8.2zM13.2 3.6h1.9c.4 0 .7.1 1 .4l1.8 2.3h-4.7z" fill="#0a0b0d" opacity="0.55" />
      <circle cx="6.4" cy="11" r="2.15" fill="#0a0b0d" />
      <circle cx="17.6" cy="11" r="2.15" fill="#0a0b0d" />
      <circle cx="6.4" cy="11" r="1" fill="currentColor" opacity="0.8" />
      <circle cx="17.6" cy="11" r="1" fill="currentColor" opacity="0.8" />
    </g>
  );
}
