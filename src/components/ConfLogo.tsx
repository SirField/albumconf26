function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 2l2.6 6.9L22 9.6l-5.6 4.7L18.2 22 12 17.8 5.8 22l1.8-7.7L2 9.6l7.4-.7z" />
    </svg>
  );
}

/** Logo tipográfica: Missões (script) & Avivamento, CONF 26, A chamada final, duas estrelas. Fundo transparente. */
export function ConfLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`relative inline-flex flex-col items-center text-center leading-none ${className}`} role="img" aria-label="Missões & Avivamento CONF 26 — A Chamada Final">
      <Star className="absolute -left-2 top-1 h-[0.09em] w-[0.09em] text-gold sm:-left-6" />
      <Star className="absolute -right-1 top-[0.32em] h-[0.06em] w-[0.06em] text-gold sm:-right-4" />
      <span className="font-script text-beige" style={{ fontSize: "1em", lineHeight: 0.9 }}>Missões</span>
      <span className="font-display uppercase tracking-wide text-foreground" style={{ fontSize: "0.34em", marginTop: "-0.05em" }}>
        <span className="text-gold">&amp;</span> Avivamento
      </span>
      <span className="mt-[0.08em] flex items-center gap-[0.12em] font-accent uppercase tracking-[0.35em] text-beige" style={{ fontSize: "0.14em" }}>
        <span>Conf</span><span className="font-display tracking-normal text-gold" style={{ fontSize: "1.6em" }}>26</span>
      </span>
      <span className="mt-[0.05em] font-accent uppercase tracking-[0.5em] text-muted-foreground" style={{ fontSize: "0.09em" }}>A chamada final</span>
    </div>
  );
}
