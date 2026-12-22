/** The CHRONOS mark: a dial with a single hand, set beside the wordmark. */
export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
      <circle cx="16" cy="16" r="14.25" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <circle cx="16" cy="16" r="10.5" stroke="currentColor" strokeWidth="0.75" opacity="0.3" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        const r1 = i % 3 === 0 ? 11.4 : 12.6;
        const x1 = (16 + Math.sin(a) * r1).toFixed(2);
        const y1 = (16 - Math.cos(a) * r1).toFixed(2);
        const x2 = (16 + Math.sin(a) * 14.25).toFixed(2);
        const y2 = (16 - Math.cos(a) * 14.25).toFixed(2);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="0.9" />;
      })}
      <path d="M16 16 L16 6.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M16 16 L22.5 19.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="16" cy="16" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-serif text-[1.35rem] font-medium tracking-[0.32em] ${className}`}>CHRONOS</span>
  );
}
