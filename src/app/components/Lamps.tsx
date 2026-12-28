export default function Lamps({ className = "" }: { className?: string }) {
  return (
    <div className={`lamps ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 24 24" className="lamp lampL">
        <path d="M3 12l8-7v4h10v6H11v4z" fill="currentColor" />
      </svg>
      <svg viewBox="0 0 24 24" className="lamp lampBeam">
        <path d="M3 8h6M3 12h6M3 16h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M12 5c5 0 9 3 9 7s-4 7-9 7z" fill="currentColor" />
      </svg>
      <svg viewBox="0 0 24 24" className="lamp lampBelt">
        <circle cx="12" cy="5" r="2.4" fill="currentColor" />
        <path d="M12 9c3 0 5 2 5 5v6M12 9c-3 0-5 2-5 5v6M7 14h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 24 24" className="lamp lampEng">
        <path d="M5 9h3V6h6v3h3l2 2v5h-3l-2 2H8l-2-2v-3H4v-4z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
      <svg viewBox="0 0 24 24" className="lamp lampR">
        <path d="M21 12l-8-7v4H3v6h10v4z" fill="currentColor" />
      </svg>
    </div>
  );
}
