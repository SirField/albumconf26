function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 0C12.8 7 17 11.2 24 12 17 12.8 12.8 17 12 24 11.2 17 7 12.8 0 12 7 11.2 11.2 7 12 0z" />
    </svg>
  );
}

/** Logo oficial (tipográfica, fundo transparente): M script + ISSÕES, & AVIVAMENTO, CONF 26', A chamada final, duas estrelas. */
export function ConfLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-block text-beige ${className}`} style={{ width: "1em", height: "0.72em" }} role="img" aria-label="Missões & Avivamento CONF 26 — A Chamada Final">
      <span className="absolute font-script" style={{ fontSize: "0.78em", left: "-0.02em", top: "-0.12em", lineHeight: 1 }}>M</span>
      <span className="absolute flex flex-col items-start leading-[0.95]" style={{ left: "0.43em", top: "0.24em" }}>
        <span className="font-accent" style={{ fontSize: "0.115em" }}>ISSÕES</span>
        <span className="font-accent" style={{ fontSize: "0.072em", marginTop: "0.02em" }}>&amp; AVIVAMENTO</span>
        <span className="font-accent" style={{ fontSize: "0.115em" }}>CONF 26'</span>
      </span>
      <span className="absolute font-display" style={{ fontSize: "0.088em", left: "0.36em", top: "0.555em", lineHeight: 1 }}>A chamada final</span>
      <span className="absolute flex gap-[0.02em]" style={{ left: "0.22em", top: "0.45em" }}>
        <Sparkle className="h-[0.07em] w-[0.07em]" />
        <Sparkle className="h-[0.07em] w-[0.07em]" />
      </span>
    </span>
  );
}
