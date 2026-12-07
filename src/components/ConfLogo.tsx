function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 0C12.8 7 17 11.2 24 12 17 12.8 12.8 17 12 24 11.2 17 7 12.8 0 12 7 11.2 11.2 7 12 0z" />
    </svg>
  );
}

/** Logo oficial (tipográfica, fundo transparente), como no cartaz. Tamanho controlado por font-size do pai. */
export function ConfLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-block pl-[2.75em] pt-[1.1em] pb-[0.3em] text-beige ${className}`} role="img" aria-label="Missões & Avivamento CONF 26 — A Chamada Final">
      <span className="absolute font-script leading-none" style={{ fontSize: "4.4em", left: "-0.02em", top: "-0.08em" }} aria-hidden="true">M</span>
      <span className="relative flex flex-col items-start leading-[0.92]" aria-hidden="true">
        <span className="font-accent" style={{ fontSize: "1em" }}>ISSÕES</span>
        <span className="font-accent" style={{ fontSize: "0.62em" }}>&amp; AVIVAMENTO</span>
        <span className="font-accent" style={{ fontSize: "1em" }}>CONF 26'</span>
        <span className="font-display" style={{ fontSize: "0.78em", marginLeft: "-1.1em", marginTop: "0.12em" }}>A chamada final</span>
        <span className="absolute flex gap-[0.08em]" style={{ left: "-2.3em", top: "1.75em" }}>
          <Sparkle className="h-[0.45em] w-[0.45em]" />
          <Sparkle className="h-[0.45em] w-[0.45em]" />
        </span>
      </span>
    </span>
  );
}
