import { useEffect, useState } from "react";

export type RecapSlide = { kicker: string; title: string; text?: string; img?: string; cta?: { href: string; label: string } };

const DURATION = 6000;

export function Recap({ slides }: { slides: RecapSlide[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (n: number) => setI((n + slides.length) % slides.length);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(i + 1), DURATION);
    return () => clearTimeout(t);
  }, [i, paused]);

  const s = slides[i];
  if (!s) return null;

  return (
    <div
      className="relative mx-auto aspect-[9/16] w-full max-w-sm overflow-hidden rounded-3xl border border-gold/40 bg-petrol-deep shadow-2xl select-none"
      onPointerDown={() => setPaused(true)}
      onPointerUp={() => setPaused(false)}
      onPointerLeave={() => setPaused(false)}
    >
      {s.img && <img key={s.img} src={s.img} alt="" className="recap-zoom absolute inset-0 h-full w-full object-cover opacity-60" />}
      <div className="absolute inset-0" style={{ background: "var(--recap-shade)" }} />
      <div className="absolute inset-x-3 top-3 z-20 flex gap-1.5">
        {slides.map((_, n) => (
          <span key={n} className="h-1 flex-1 overflow-hidden rounded-full bg-beige/25">
            <span
              key={`${n}-${i}`}
              className={`block h-full bg-gold ${n < i ? "w-full" : n === i ? "recap-bar" : "w-0"}`}
              style={n === i ? { animationDuration: `${DURATION}ms`, animationPlayState: paused ? "paused" : "running" } : undefined}
            />
          </span>
        ))}
      </div>
      <button type="button" aria-label="Anterior" onClick={() => go(i - 1)} className="absolute inset-y-0 left-0 z-10 w-1/3" />
      <button type="button" aria-label="Próximo" onClick={() => go(i + 1)} className="absolute inset-y-0 right-0 z-10 w-2/3" />
      <div key={i} className="pointer-events-none relative z-10 flex h-full flex-col justify-end p-7 pb-10 text-left">
        <p className="recap-pop font-accent text-xs uppercase tracking-[0.3em] text-gold">{s.kicker}</p>
        <h3 className="recap-pop mt-3 font-display text-5xl uppercase leading-[0.95] text-beige" style={{ animationDelay: ".12s" }}>{s.title}</h3>
        {s.text && <p className="recap-pop mt-4 text-lg leading-snug text-beige/90" style={{ animationDelay: ".25s" }}>{s.text}</p>}
        {s.cta && (
          <a href={s.cta.href} target="_blank" rel="noopener noreferrer" className="recap-pop recap-glow pointer-events-auto mt-6 inline-flex items-center justify-center rounded-full bg-gold px-6 py-4 font-display text-lg uppercase tracking-wider text-primary-foreground transition active:scale-95" style={{ animationDelay: ".4s" }}>
            {s.cta.label} <span aria-hidden="true" className="ml-2">↗</span>
          </a>
        )}
      </div>
      <div className="absolute bottom-3 inset-x-0 z-20 text-center font-accent text-[10px] uppercase tracking-[0.3em] text-beige/60">{i + 1} / {slides.length} · toque para avançar</div>
    </div>
  );
}
