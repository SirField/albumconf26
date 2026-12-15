import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ConfLogo } from "../components/ConfLogo";
import churchLogo from "../assets/missao-apostolica-imersao.png.asset.json";
const artMap = import.meta.glob<{ url: string }>("../assets/gallery/*.asset.json", { eager: true, import: "default" });
const arts = [1, 8].map((n) => artMap[`../assets/gallery/arte-conf26-${n}.webp.asset.json`]!);
const INVITE = "Venha cultuar conosco na Missão Apostólica Imersão! Terça 19h30 (Culto da Família), quinta 19h30 (Culto de Libertação), domingo 09h (EBD) e 18h30 (Celebração).";
const CULTOS = [
  ["Terça-feira", "Culto da Família", "19h30 às 21h"],
  ["Quinta-feira", "Culto de Libertação", "19h30 às 21h"],
  ["Domingo de manhã", "EBD — Escola Bíblica Dominical", "09h às 11h"],
  ["Domingo à noite", "Culto de Celebração", "18h30 às 21h"],
] as const;


import qrCode from "../assets/instagram-qrcode.png.asset.json";

const PHOTO_ALBUM = "https://drive.google.com/drive/folders/140CW1mjpu92eSZaAY1gy6eXXMrKWvFPQ";
const INSTA = "https://www.instagram.com/missaoapostolicaimersao?avpt=MTI2aGZteDFhN2RzMQ==";
const WHATS = "https://wa.me/5521989104858";
// Local definido pelo nome do lugar no Google Maps (o endereço/CEP escrito levava a lugares errados).
const PLACE = "Missão Apostólica Imersão em Apolo III";
const PIN = encodeURIComponent("Missão Apostolica Imersão em Apolo III, São Gonçalo - RJ");
import { countdownState } from "../lib/countdown";
import { Recap } from "../components/Recap";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CONF 26 Missões & Avivamento — Fotos | Missão Apostólica Imersão" },
      { name: "description", content: "Confira o álbum de fotos da Missões & Avivamento CONF 26 — A Chamada Final, realizada em 12 e 13 de dezembro de 2026 na Missão Apostólica." },
      { property: "og:title", content: "Missões & Avivamento CONF 26 — A Chamada Final" },
      { property: "og:description", content: "Reveja os momentos da conferência de 12 e 13 de dezembro de 2026. Acesse o álbum de fotos da CONF 26." },
      { property: "og:type", content: "website" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Pregação na Missões & Avivamento CONF 26, Missão Apostólica Imersão" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "https://albumconf26.lovable.app/__l5e/assets-v1/71fe97af-c511-4d2b-a048-ba350e94485a/foto-conf26-compartilhar.jpg" },
      { name: "twitter:image", content: "https://albumconf26.lovable.app/__l5e/assets-v1/71fe97af-c511-4d2b-a048-ba350e94485a/foto-conf26-compartilhar.jpg" },
      { property: "og:url", content: "https://albumconf26.lovable.app/" },
    ],
    links: [{ rel: "canonical", href: "https://albumconf26.lovable.app/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "Event", name: "Missões & Avivamento CONF 26 — A Chamada Final", startDate: "2026-12-12T09:00:00-03:00", endDate: "2026-12-13T21:00:00-03:00", eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode", image: ["https://albumconf26.lovable.app/__l5e/assets-v1/71fe97af-c511-4d2b-a048-ba350e94485a/foto-conf26-compartilhar.jpg"], location: { "@type": "Place", name: "Missão Apostólica Imersão em Apolo III", address: { "@type": "PostalAddress", addressLocality: "São Gonçalo", addressRegion: "RJ", addressCountry: "BR" } }, organizer: { "@type": "Organization", name: "Missão Apostólica Imersão", url: "https://albumconf26.lovable.app/" } }) }],
  }),
  component: Index,
});

const btnPrimary = "inline-flex items-center justify-center rounded-md bg-primary px-6 py-4 font-display text-lg uppercase tracking-wider text-primary-foreground shadow-lg transition hover:bg-gold focus-visible:outline-2 focus-visible:outline-ring";
const btnGhost = "inline-flex items-center justify-center rounded-md border border-beige/50 px-6 py-4 font-display text-lg uppercase tracking-wider text-beige transition hover:bg-beige/10";

function useCountdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (now === null) return null;
  const st = countdownState(now);
  if (st.kind !== "wait") return { kind: st.kind } as const;
  const d = st.ms;
  return { kind: "wait" as const, label: st.label, parts: [
    [Math.floor(d / 864e5), "dias"],
    [Math.floor(d / 36e5) % 24, "horas"],
    [Math.floor(d / 6e4) % 60, "min"],
    [Math.floor(d / 1e3) % 60, "seg"],
  ] as const };
}

function Countdown() {
  const c = useCountdown();
  if (c?.kind === "live") return <p className="font-display text-2xl uppercase text-gold">A conferência está acontecendo agora!</p>;
  if (c?.kind === "over") return <p className="font-display text-2xl uppercase text-gold">A conferência terminou. Obrigado pela presença!</p>;
  return (
    <div>
    {c?.label && <p className="mb-3 font-accent text-xs uppercase tracking-[0.3em] text-gold">{c.label}</p>}
    <div className="grid grid-cols-4 gap-2 sm:gap-4" aria-live="off" aria-label="Contagem regressiva para a conferência">
      {(c?.parts ?? [[0,"dias"],[0,"horas"],[0,"min"],[0,"seg"]]).map(([v, l]) => (
        <div key={l} className="rounded-md border border-border bg-petrol-deep/60 px-2 py-3 text-center backdrop-blur-sm">
          <div className="font-display text-3xl tabular-nums text-beige sm:text-4xl">{c ? String(v).padStart(2, "0") : "--"}</div>
          <div className="mt-1 font-accent text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{l}</div>
        </div>
      ))}
    </div>
    </div>
  );
}

function Eyebrow({ children }: { children: string }) {
  return <p className="font-accent text-xs uppercase tracking-[0.4em] text-gold">{children}</p>;
}

function Nav() {
  const links = [["#sobre","Sobre"],["#cultos","Cultos"],["#galeria","Recap"],["#local","Local"],["#contato","Contato"]];
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-petrol-deep/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a href="#topo" className="font-script text-3xl text-beige">Missões</a>
        <nav className="hidden gap-6 lg:flex">
          {links.map(([h, l]) => <a key={h} href={h} className="font-accent text-xs uppercase tracking-[0.25em] text-muted-foreground transition hover:text-beige">{l}</a>)}
        </nav>
        <a href="#fotos" className="shrink-0 rounded-md bg-primary px-4 py-2 font-display text-sm uppercase tracking-wider text-primary-foreground hover:bg-gold">Fotos</a>
      </div>
    </header>
  );
}

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Nav />

      {/* HERO */}
      <section id="topo" className="relative flex min-h-svh items-center justify-center bg-background px-5 pb-16 pt-24">
        <div className="pointer-events-none absolute inset-0" style={{ background: "var(--glow)" }} />
        <div className="grain pointer-events-none absolute inset-0" />
        <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center text-center">
          <h1 className="animate-rise text-[2.6rem] sm:text-[4.5rem]">
            <ConfLogo />
          </h1>
          <div className="animate-rise mt-4 flex flex-col items-center gap-2 font-accent text-sm uppercase tracking-[0.2em] text-beige sm:flex-row sm:gap-6" style={{ animationDelay: ".2s" }}>
            <span>12 e 13 de dezembro de 2026</span><span className="hidden text-gold sm:inline">✦</span>
            <span>09h às 21h</span><span className="hidden text-gold sm:inline">✦</span>
            <span>Sede da Missão Apostólica</span>
          </div>
          <div className="animate-rise mt-8 w-full max-w-md" style={{ animationDelay: ".35s" }}><Countdown /></div>
          <div className="animate-rise mt-8 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center" style={{ animationDelay: ".5s" }}>
            <a href="#fotos" className={btnPrimary}>Ver fotos da conferência</a>
            <a href="#cultos" className={btnGhost}>Ver horários dos cultos</a>
          </div>
        </div>
      </section>

      {/* FOTOS */}
      <section id="fotos" className="relative scroll-mt-20 border-y border-gold/30 bg-petrol-deep px-5 py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0" style={{ background: "var(--glow)" }} />
        <div className="relative mx-auto max-w-3xl text-center">
          <Eyebrow>Álbum de fotos</Eyebrow>
          <h2 className="mt-4 font-display text-5xl uppercase leading-none text-beige sm:text-6xl">Registros da <span className="text-gold">CONF 26</span></h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">Reveja os momentos da Missões &amp; Avivamento CONF 26 — A Chamada Final. Acesse as fotos da conferência realizada nos dias 12 e 13 de dezembro de 2026.</p>
          <a href={PHOTO_ALBUM} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} mt-8 w-full sm:w-auto`}>Acessar álbum de fotos <span aria-hidden="true" className="ml-3">↗</span></a>
          <p className="mt-4 text-sm text-muted-foreground">O álbum abre no Google Drive, em uma nova aba.</p>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="bg-beige px-5 py-20 text-primary-foreground sm:py-28">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1fr_1.3fr] md:items-center">
          <div>
            <Eyebrow>Sobre a conferência</Eyebrow>
            <h2 className="mt-3 font-display text-5xl uppercase leading-none sm:text-6xl">A chamada <span className="font-script normal-case text-ember">final</span></h2>
          </div>
          <div className="space-y-4 text-lg leading-relaxed">
            <p>A Missões &amp; Avivamento CONF 26 é um tempo de despertar. Reunimos a igreja para ouvir com urgência e reverência o chamado de Deus para esta geração.</p>
            <p>Nossa proposta ministerial é unir ensino, comunhão e diálogo para fortalecer o compromisso de cada participante com a obra missionária e com uma vida de avivamento genuíno.</p>
          </div>
        </div>
      </section>

      {/* CULTOS */}
      <section id="cultos" className="relative px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <Eyebrow>Nossos cultos</Eyebrow>
          <h2 className="mt-3 font-display text-5xl uppercase leading-none text-beige sm:text-6xl">Venha cultuar conosco</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {CULTOS.map(([d, n, h], k) => (
              <div key={n} className="animate-rise rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-gold" style={{ animationDelay: `${k * 0.1}s` }}>
                <div className="font-accent text-xs uppercase tracking-[0.25em] text-gold">{d}</div>
                <div className="mt-2 font-display text-3xl uppercase text-beige">{n}</div>
                <div className="mt-1 text-lg text-muted-foreground">{h}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-gold/50 bg-gold/10 p-6">
            <p className="font-accent text-xs uppercase tracking-[0.25em] text-gold">Último dia do ano · na sede</p>
            <p className="mt-2 font-display text-3xl uppercase text-beige">Culto da Virada</p>
            <p className="mt-1 text-muted-foreground">Encerre o ano conosco na sede da Missão Apostólica.</p>
          </div>
        </div>
      </section>

      {/* GALERIA RECAP */}
      <section id="galeria" className="px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl text-center">
          <Eyebrow>Recap CONF 26</Eyebrow>
          <h2 className="mb-10 mt-3 font-display text-5xl uppercase leading-none text-beige sm:text-6xl">Momentos da conferência</h2>
          <Recap slides={[
            { kicker: "12 e 13 de dezembro", title: "A chamada final", text: "Missões & Avivamento CONF 26.", ...(arts[0] ? { img: arts[0].url } : {}) },
            { kicker: "Ensino e perguntas e respostas", title: "Dois dias de Palavra", text: "Das 09h às 21h, na sede da Missão Apostólica.", ...(arts[1] ? { img: arts[1].url } : {}) },
            { kicker: "Álbum de fotos", title: "Reveja tudo", text: "Todas as fotos da conferência no Google Drive.", ...(arts[0] ? { img: arts[0].url } : {}), cta: { href: PHOTO_ALBUM, label: "Abrir álbum" } },
          ]} />
        </div>
      </section>

      {/* LOCAL */}
      <section id="local" className="px-5 py-20 sm:py-28">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[1fr_1.4fr] md:items-center">
          <div>
            <Eyebrow>Localização</Eyebrow>
            <h2 className="mt-3 font-display text-5xl uppercase leading-none text-beige">Sede da Missão Apostólica</h2>
            <p className="mt-4 text-lg">{PLACE}</p>
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${PIN}`} target="_blank" rel="noopener noreferrer" className={`${btnGhost} mt-6`}>Traçar rota</a>
          </div>
          <div className="h-80 overflow-hidden rounded-lg border border-border sm:h-96">
            <iframe title="Mapa da Sede da Missão Apostólica" src={`https://maps.google.com/maps?q=${PIN}&z=16&output=embed`} className="h-full w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="bg-beige px-5 py-20 text-center text-primary-foreground sm:py-24">
        <Eyebrow>Redes sociais e contato</Eyebrow>
        <h2 className="mx-auto mt-3 max-w-xl font-display text-5xl uppercase leading-none">Fale com a gente</h2>
        <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
          <a href={INSTA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-md bg-primary-foreground px-6 py-4 font-display text-lg uppercase tracking-wider text-primary transition hover:opacity-90">Instagram oficial</a>
          <a href={WHATS} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-md border-2 border-primary-foreground px-6 py-4 font-display text-lg uppercase tracking-wider transition hover:bg-primary-foreground/10">WhatsApp +55 21 98910-4858</a>
        </div>
        <a href={`https://wa.me/?text=${encodeURIComponent(INVITE)}`} target="_blank" rel="noopener noreferrer" className="mx-auto mt-3 inline-flex items-center justify-center rounded-md px-6 py-3 font-display text-lg uppercase tracking-wider underline underline-offset-4">Convidar amigos no WhatsApp</a>
        <a href={INSTA} target="_blank" rel="noopener noreferrer" className="mx-auto mt-10 block w-44 rounded-xl bg-background/0 p-0">
          <img src={qrCode.url} alt="QR Code do Instagram @missaoapostolicaimersao" width={176} height={176} className="h-44 w-44 rounded-xl bg-[oklch(1_0_0)] p-3 shadow-lg" />
          <span className="mt-3 block font-accent text-xs tracking-[0.2em]">@missaoapostolicaimersao</span>
        </a>
      </section>

      <footer className="bg-petrol-deep px-5 py-10 text-sm text-muted-foreground">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <img src={churchLogo.url} alt="Missão Apostólica Imersão — Ministério Brasas do Reino" width={180} height={120} loading="lazy" className="mx-auto mb-3 h-16 w-auto rounded-md bg-[oklch(1_0_0)] px-3 py-1 md:mx-0" />
            <p>Missões &amp; Avivamento CONF 26 — A Chamada Final · 12 e 13 de dezembro de 2026</p>
          </div>
          <div className="flex gap-5">
            <a href={INSTA} target="_blank" rel="noopener noreferrer" className="hover:text-beige">Instagram</a>
            <a href={WHATS} target="_blank" rel="noopener noreferrer" className="hover:text-beige">WhatsApp</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
