import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import churchLogo from "../assets/missao-apostolica-imersao.png.asset.json";
import viradaArt from "../assets/culto-da-virada-2027.jpg";
const artMap = import.meta.glob<{ url: string }>("../assets/gallery/*.asset.json", { eager: true, import: "default" });
const arts = [1, 8].map((n) => artMap[`../assets/gallery/arte-conf26-${n}.webp.asset.json`]!);
const galleryArts = [1, 2, 3, 4].map((n) => artMap[`../assets/gallery/arte-conf26-${n}.webp.asset.json`]!).filter(Boolean);
const INVITE = "Venha cultuar conosco na Missão Apostólica Imersão! Terça 19h30 (Culto da Família), quinta 19h30 (Culto de Libertação), domingo 09h (EBD) e 18h30 (Celebração).";
const CULTOS = [
  ["Terça-feira", "Culto da Família", "19h30 às 21h30"],
  ["Quinta-feira", "Culto de Libertação", "19h30 às 21h30"],
  ["Domingo de manhã", "EBD — Escola Bíblica Dominical", "09h às 11h"],
  ["Domingo à noite", "Culto de Celebração", "18h30 às 20h30"],
] as const;


import qrCode from "../assets/instagram-qrcode.png.asset.json";

const PHOTO_ALBUM = "https://drive.google.com/drive/folders/140CW1mjpu92eSZaAY1gy6eXXMrKWvFPQ";
const INSTA = "https://www.instagram.com/missaoapostolicaimersao?avpt=MTI2aGZteDFhN2RzMQ==";
const WHATS = "https://wa.me/5521989104858";
const SHARE_INVITE = `https://wa.me/?text=${encodeURIComponent("✨ Culto da Virada — Missão Apostólica Imersão ✨\n31 de dezembro, às 19h30\nR. Gov. Roberto Silveira, 327 – Apolo III, São Gonçalo/RJ\nVamos atravessar o ano adorando! Veja as canções e a localização: https://missaoapostolicaimersao.lovable.app")}`;
const SPOTIFY_PLAYLIST = "https://open.spotify.com/playlist/0sHXSS9uVC2zsZaeztYifV";
const SPOTIFY_EMBED = "https://open.spotify.com/embed/playlist/0sHXSS9uVC2zsZaeztYifV?utm_source=generator&theme=0";
const NEW_YEAR_SONGS = [
  "Sou Grato por Seu Amor",
  "De Repente",
  "Vamos Cantar",
  "Ele é Deus",
  "A Cristo Seja a Glória",
  "Jireh",
  "Estações",
  "O Poder do Teu Amor",
  "Um Novo Dia",
] as const;
// Local definido pelo nome do lugar no Google Maps (o endereço/CEP escrito levava a lugares errados).
const PLACE = "R. Gov. Roberto Silveira, 327 – Apolo III, São Gonçalo/RJ";
const PIN = encodeURIComponent("-22.777606,-42.947014");
const MAP_QUERY = encodeURIComponent("Missão Apostólica Imersão em Apolo III, São Gonçalo - RJ");
import { Recap } from "../components/Recap";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Culto da Virada 2027 | Missão Apostólica Imersão" },
      { name: "description", content: "Culto da Virada da Missão Apostólica Imersão: 31 de dezembro, às 19h30, na R. Gov. Roberto Silveira, 327, Apolo III. Ouça a playlist e confira também o álbum da CONF 26." },
      { property: "og:title", content: "Culto da Virada 2027 | Missão Apostólica Imersão" },
      { property: "og:description", content: "31 de dezembro, às 19h30, na R. Gov. Roberto Silveira, 327 – Apolo III. Venha atravessar o ano adorando conosco!" },
      { property: "og:type", content: "website" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Arte do Culto da Virada da Missão Apostólica Imersão, 31 de dezembro às 19h30" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "https://missaoapostolicaimersao.lovable.app/og-culto-da-virada.jpg" },
      { name: "twitter:image", content: "https://missaoapostolicaimersao.lovable.app/og-culto-da-virada.jpg" },
      { property: "og:url", content: "https://missaoapostolicaimersao.lovable.app/" },
    ],
    links: [{ rel: "canonical", href: "https://missaoapostolicaimersao.lovable.app/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "Event", name: "Missões & Avivamento CONF 26 — A Chamada Final", startDate: "2026-12-12T09:00:00-03:00", endDate: "2026-12-13T21:00:00-03:00", eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode", image: ["https://missaoapostolicaimersao.lovable.app/og-culto-da-virada.jpg"], location: { "@type": "Place", name: "Missão Apostólica Imersão em Apolo III", address: { "@type": "PostalAddress", addressLocality: "São Gonçalo", addressRegion: "RJ", addressCountry: "BR" } }, organizer: { "@type": "Organization", name: "Missão Apostólica Imersão", url: "https://missaoapostolicaimersao.lovable.app/" } }) }],
  }),
  component: Index,
});

const btnPrimary = "inline-flex items-center justify-center rounded-full bg-[linear-gradient(100deg,var(--ember),var(--gold))] px-7 py-4 font-display text-lg uppercase tracking-wider text-white shadow-[0_18px_45px_-18px_var(--ember)] ring-4 ring-ember/25 animate-[pulse_2s_ease-in-out_infinite] transition duration-300 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-ring";
const btnGhost = "inline-flex items-center justify-center rounded-full border-2 border-petrol-deep/25 bg-white/55 px-7 py-4 font-display text-lg uppercase tracking-wider text-petrol-deep shadow-lg backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-white";

function Eyebrow({ children }: { children: string }) {
  return <p className="font-accent text-xs uppercase tracking-[0.4em] text-gold">{children}</p>;
}

function ViradaCountdown() {
  const target = Date.parse("2026-12-31T19:30:00-03:00");
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  const diff = Math.max(0, target - now);
  const parts = [
    [Math.floor(diff / 86400000), "dias"],
    [Math.floor(diff / 3600000) % 24, "horas"],
    [Math.floor(diff / 60000) % 60, "min"],
    [Math.floor(diff / 1000) % 60, "seg"],
  ] as const;
  if (diff === 0) return <p className="mt-9 font-display text-2xl uppercase text-petrol-deep">É hoje! Venha cultuar conosco</p>;
  return (
    <div className="animate-rise mt-9" style={{ animationDelay: ".62s" }} aria-label="Contagem regressiva para o Culto da Virada">
      <p className="font-accent text-[11px] uppercase tracking-[0.3em] text-petrol-deep/60">Faltam para a virada</p>
      <div className="mt-3 flex justify-center gap-2 lg:justify-start">
        {parts.map(([value, label]) => (
          <span key={label} className="min-w-16 rounded-2xl border border-petrol-deep/12 bg-white/80 px-3 py-2 text-center shadow-sm backdrop-blur">
            <span className="block font-display text-3xl leading-none text-petrol-deep">{String(value).padStart(2, "0")}</span>
            <span className="mt-1 block font-accent text-[10px] uppercase tracking-[0.24em] text-petrol-deep/55">{label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Nav() {
  const links = [["#virada","Virada"],["#musicas","Playlist"],["#fotos","Fotos CONF 26"],["#cultos","Cultos"],["#local","Local"],["#contato","Contato"]];
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-petrol-deep/10 bg-beige/82 shadow-[0_18px_50px_-34px_var(--petrol-deep)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a href="#virada" aria-label="Missão Apostólica Imersão" className="shrink-0"><img src={churchLogo.url} alt="Logo da Missão Apostólica Imersão" width={180} height={120} className="h-12 w-auto rounded-md bg-white object-contain sm:h-14" /></a>
        <nav className="hidden gap-6 lg:flex">
          {links.map(([h, l]) => <a key={h} href={h} className="font-accent text-xs uppercase tracking-[0.22em] text-petrol-deep/65 transition hover:text-ember">{l}</a>)}
        </nav>
        <a href="#virada" className="shrink-0 rounded-full bg-[linear-gradient(100deg,var(--ember),var(--gold))] px-5 py-2.5 font-display text-sm uppercase tracking-wider text-white shadow-lg transition hover:brightness-105"><span aria-hidden="true" className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#c9a227] align-middle" />31/12 · 19h30</a>
      </div>
    </header>
  );
}

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Nav />

      {/* CULTO DA VIRADA — DESTAQUE PRINCIPAL */}
      <section id="virada" className="relative isolate overflow-hidden bg-[radial-gradient(circle_at_12%_8%,oklch(0.9_0.03_85/45%),transparent_34%),radial-gradient(circle_at_88%_18%,oklch(0.78_0.09_230/28%),transparent_36%),linear-gradient(160deg,white,white_58%,oklch(0.985_0.018_82))] px-5 pb-20 pt-28 sm:pb-24 lg:min-h-svh lg:pt-32">
        <span className="pointer-events-none absolute -top-10 left-0 select-none font-display text-[9rem] leading-none text-petrol-deep/[0.055] sm:text-[15rem]" aria-hidden="true">2027</span>
        <span className="pointer-events-none absolute -bottom-16 right-0 select-none font-display text-[9rem] leading-none text-petrol-deep/[0.055] sm:text-[15rem]" aria-hidden="true">2027</span>
        <span className="float-spark pointer-events-none absolute right-[7%] top-28 text-6xl text-petrol-deep/75" aria-hidden="true">✦</span>
        <span className="float-spark pointer-events-none absolute bottom-24 left-[4%] text-5xl text-petrol-deep/70" style={{ animationDelay: "1.1s" }} aria-hidden="true">✦</span>
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.08fr_.92fr]">
          <div className="text-center lg:text-left">
            <p className="animate-rise inline-flex rounded-full border border-ember/35 bg-white/65 px-4 py-2 font-accent text-[11px] uppercase tracking-[0.3em] text-ember shadow-sm backdrop-blur">Evento principal · Missão Apostólica Imersão</p>
            <h1 className="animate-rise mt-6 font-display uppercase leading-[0.88] text-petrol-deep" style={{ animationDelay: ".08s" }}>
              <span className="relative block text-7xl sm:text-8xl lg:text-9xl"><span className="bg-[linear-gradient(100deg,var(--ember),var(--gold))] bg-clip-text text-transparent">Culto</span><span className="ml-3 inline-block align-baseline font-script text-5xl normal-case tracking-normal text-petrol-deep sm:text-6xl">da</span></span>
              <span className="block bg-[linear-gradient(100deg,var(--ember),var(--gold))] bg-clip-text text-7xl text-transparent sm:text-8xl lg:text-9xl">Virada</span>
            </h1>
            <div className="animate-rise mt-8 flex flex-col items-center gap-3 font-display text-2xl uppercase tracking-wide text-petrol-deep sm:flex-row sm:justify-center lg:justify-start" style={{ animationDelay: ".2s" }}>
              <span>31 de dezembro</span><span className="hidden text-ember sm:inline">|</span><span>19h30</span>
            </div>
            <p className="animate-rise mt-3 font-accent text-sm uppercase tracking-[0.22em] text-petrol-deep/70" style={{ animationDelay: ".28s" }}>R. Gov. Roberto Silveira, 327 – Apolo III</p>
            <p className="animate-rise mx-auto mt-6 max-w-xl text-lg leading-relaxed text-petrol-deep/75 lg:mx-0" style={{ animationDelay: ".36s" }}>Vamos atravessar o ano adorando, agradecendo pelo que Deus fez e consagrando 2027 ao Senhor. Prepare o coração, convide sua família e venha celebrar conosco.</p>
            <p className="animate-rise mt-8 flex items-center justify-center gap-2 font-accent text-xs font-bold uppercase tracking-[0.28em] text-ember lg:justify-start" style={{ animationDelay: ".42s" }}><span className="animate-bounce text-base" aria-hidden="true">↓</span> Toque nos botões <span className="animate-bounce text-base" aria-hidden="true">↓</span></p>
            <div className="animate-rise mx-auto mt-3 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center lg:mx-0 lg:justify-start" style={{ animationDelay: ".45s" }}>
              <a href="#musicas" className={btnPrimary}>Ouvir as canções <span aria-hidden="true" className="ml-2 animate-pulse">›</span></a>
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${PIN}`} target="_blank" rel="noopener noreferrer" className={btnGhost}>Traçar rota <span aria-hidden="true" className="ml-2 animate-pulse">›</span></a>
              <a href={SHARE_INVITE} target="_blank" rel="noopener noreferrer" className={btnGhost}>Convidar no WhatsApp <span aria-hidden="true" className="ml-2 animate-pulse">›</span></a>
            </div>
            <ViradaCountdown />
            <div className="animate-rise mt-9 flex items-end justify-center gap-1.5 lg:justify-start" aria-hidden="true" style={{ animationDelay: ".55s" }}>
              {[18,36,24,48,30,58,22,42,18].map((h, i) => <span key={i} className="eq-bar w-1.5 rounded-full bg-gradient-to-t from-petrol-deep via-ember to-gold" style={{ height: `${h}px`, animationDelay: `${i * 0.09}s` }} />)}
            </div>
          </div>
          <figure className="animate-rise relative mx-auto w-full max-w-md lg:max-w-none" style={{ animationDelay: ".22s" }}>
            <div className="absolute -inset-4 rounded-[2.4rem] bg-[linear-gradient(140deg,var(--gold),transparent_45%,oklch(0.62_0.13_245))] opacity-45 blur-2xl" aria-hidden="true" />
            <img src={viradaArt} alt="Cartaz do Culto da Virada da Missão Apostólica Imersão, 31 de dezembro às 19h30, R. Gov. Roberto Silveira, 327, Apolo III" className="relative aspect-[4/5] w-full rounded-[2rem] border border-white/80 object-cover shadow-[0_35px_80px_-35px_var(--petrol-deep)]" />
            <figcaption className="absolute inset-x-4 bottom-4 rounded-full bg-petrol-deep/82 px-4 py-2.5 text-center font-display text-base uppercase tracking-wider text-beige shadow-xl backdrop-blur">31/12 · 19h30 · Apolo III</figcaption>
          </figure>
        </div>
      </section>

      {/* MÚSICAS */}
      <section id="musicas" className="relative scroll-mt-20 overflow-hidden bg-white px-3 py-14 sm:px-5 sm:py-20">
        <span className="float-spark pointer-events-none absolute left-[7%] top-14 text-3xl text-gold" aria-hidden="true">✦</span>
        <span className="float-spark pointer-events-none absolute bottom-20 right-[6%] text-2xl text-beige" style={{ animationDelay: "1.4s" }} aria-hidden="true">✦</span>
        <div className="vibrant-gradient relative mx-auto grid max-w-6xl items-center gap-12 overflow-hidden rounded-[2.5rem] bg-[linear-gradient(135deg,var(--petrol-deep),oklch(0.36_0.12_215),oklch(0.48_0.12_245),oklch(0.38_0.11_255),var(--petrol-deep))] px-5 py-12 shadow-[0_35px_80px_-40px_var(--petrol-deep)] sm:px-10 lg:grid-cols-[1fr_1.05fr]">
          <span className="recap-blob pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-gold/25 blur-3xl" aria-hidden="true" />
          <span className="recap-blob pointer-events-none absolute -bottom-28 right-0 h-80 w-80 rounded-full bg-[oklch(0.68_0.13_235/35%)] blur-3xl" style={{ animationDelay: "1.6s" }} aria-hidden="true" />
          <span className="spin-slow pointer-events-none absolute right-8 top-8 hidden h-28 w-28 rounded-full border-[14px] border-beige/15 border-t-gold/70 sm:block" aria-hidden="true" />
          <div className="text-center lg:text-left">
            <Eyebrow>Canções do Culto de Ano Novo</Eyebrow>
            <h2 className="mt-4 font-display text-5xl uppercase leading-none text-beige sm:text-6xl">Ouça e <span className="text-gold">adore</span></h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-beige/80 lg:mx-0">Prepare o coração para a virada com as canções do nosso Culto de Ano Novo. Toque no play, aumente o som e venha cultuar conosco.</p>
            <div className="mt-8 flex items-end justify-center gap-1.5 lg:justify-start" aria-hidden="true">
              {[20,42,28,56,34,64,26,48,22,38,18].map((h, i) => <span key={i} className="eq-bar w-2 rounded-full bg-[linear-gradient(to_bottom,#e8dcc4,white)]" style={{ height: `${h}px`, animationDelay: `${i * 0.08}s` }} />)}
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-2 lg:justify-start">
              {NEW_YEAR_SONGS.map((song) => <span key={song} className="rounded-full border border-beige/20 bg-petrol-deep/45 px-3 py-1.5 text-sm text-beige/90 backdrop-blur">{song}</span>)}
            </div>
            <a href={SPOTIFY_PLAYLIST} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} mt-9`}>Abrir playlist no Spotify <span aria-hidden="true" className="ml-3">↗</span></a>
          </div>
          <div className="culto-card overflow-hidden rounded-[2rem] border border-gold/45 bg-petrol-deep/70 p-2 shadow-2xl backdrop-blur-xl">
            <iframe title="Playlist Canções do Culto de Ano Novo no Spotify" src={SPOTIFY_EMBED} width="100%" height="520" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" className="block w-full rounded-[1.65rem] border-0" />
          </div>
        </div>
      </section>

      {/* FOTOS */}
      <section id="fotos" className="relative scroll-mt-20 bg-white px-3 py-14 sm:px-5 sm:py-20">
        <div className="pointer-events-none absolute inset-0" style={{ background: "var(--glow)" }} />
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-petrol-deep px-5 py-14 text-center shadow-[0_35px_80px_-42px_var(--petrol-deep)] sm:px-10">
          <Eyebrow>Álbum de fotos</Eyebrow>
          <h2 className="mt-4 font-display text-5xl uppercase leading-none text-beige sm:text-6xl">Registros da <span className="text-gold">CONF 26</span></h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-beige/75">Reveja os momentos da Missões &amp; Avivamento CONF 26 — A Chamada Final. Acesse as fotos da conferência realizada nos dias 12 e 13 de dezembro de 2026.</p>
          <a href={PHOTO_ALBUM} target="_blank" rel="noopener noreferrer" aria-label="Abrir o álbum completo de fotos da CONF 26 no Google Drive" className="group mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {galleryArts.map((art, index) => (
              <span key={art.url} className={`relative overflow-hidden rounded-3xl border border-beige/15 bg-card shadow-2xl ${index % 2 ? "translate-y-4" : ""}`}>
                <img src={art.url} alt="" loading="lazy" className="aspect-[4/5] h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-petrol-deep/55 via-transparent to-transparent" />
              </span>
            ))}
          </a>
          <a href={PHOTO_ALBUM} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} mt-12 w-full sm:w-auto`}>Acessar álbum de fotos <span aria-hidden="true" className="ml-3">↗</span></a>
          <p className="mt-4 text-sm text-beige/65">O álbum abre no Google Drive, em uma nova aba.</p>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="bg-white px-3 py-14 text-petrol-deep sm:px-5 sm:py-20">
        <div className="relative mx-auto grid max-w-6xl gap-10 overflow-hidden rounded-[2.5rem] border border-petrol-deep/10 bg-[linear-gradient(135deg,#dcefff,white_45%,#f6efe3)] px-6 py-14 shadow-[0_35px_80px_-45px_var(--petrol-deep)] sm:px-12 md:grid-cols-[1fr_1.3fr] md:items-center">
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
      <section id="cultos" className="relative overflow-hidden bg-white px-5 py-20 sm:py-28">
        <span className="float-spark pointer-events-none absolute right-[8%] top-16 text-3xl text-gold" aria-hidden="true">✦</span>
        <span className="float-spark pointer-events-none absolute left-[5%] top-40 text-xl text-ember" style={{ animationDelay: "1.2s" }} aria-hidden="true">✦</span>
        <div className="mx-auto max-w-5xl">
          <Eyebrow>Nossos cultos</Eyebrow>
          <h2 className="mt-3 font-display text-5xl uppercase leading-none text-petrol-deep sm:text-6xl">Venha cultuar conosco</h2>
          <div className="relative mt-8 overflow-hidden rounded-full border border-petrol-deep/15 bg-white py-3 shadow-[0_20px_45px_-28px_var(--gold)]" aria-hidden="true">
            <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap font-display text-lg uppercase tracking-[0.18em] text-petrol-deep">
              {[0,1].map((copy) => <span key={copy} className="flex items-center gap-8">{["Culto da Família ✦ Terça 19h30","Culto de Libertação ✦ Quinta 19h30","EBD ✦ Domingo 09h","Culto de Celebração ✦ Domingo 18h30","Culto da Virada ✦ Último dia do ano"].map((item) => <span key={item}>{item}</span>)}</span>)}
            </div>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {CULTOS.map(([d, n, h], k) => {
              const palette = [
                { bg: "linear-gradient(145deg,#102f5c,#173a6e)", text: "#ffffff", sub: "rgba(255,255,255,.78)", label: "#bcd9f7" },
                { bg: "linear-gradient(145deg,#1d5f9e,#2f86c9)", text: "#ffffff", sub: "rgba(255,255,255,.82)", label: "#dff1ff" },
                { bg: "linear-gradient(145deg,#dcefff,#b9dcf7)", text: "#173a6e", sub: "rgba(23,58,110,.72)", label: "#2f6da8" },
                { bg: "linear-gradient(145deg,#ffffff,#f6efe3)", text: "#173a6e", sub: "rgba(23,58,110,.7)", label: "#5b84ad" },
              ][k]!;
              return (
              <div key={n} className="culto-card animate-rise rounded-3xl border border-petrol-deep/10 p-6 shadow-[0_24px_55px_-32px_var(--petrol-deep)] transition duration-300 hover:-translate-y-1" style={{ animationDelay: `${k * 0.1}s`, backgroundImage: palette.bg, color: palette.text }}>
                <div className="font-accent text-xs uppercase tracking-[0.25em]" style={{ color: palette.label }}>{d}</div>
                <div className="mt-2 font-display text-3xl uppercase">{n}</div>
                <div className="mt-1 text-lg" style={{ color: palette.sub }}>{h}</div>
              </div>
              );
            })}
          </div>
          <div className="mt-6 rounded-3xl border border-petrol-deep/15 bg-[linear-gradient(135deg,#ffffff,#f6efe3)] p-6 shadow-[0_24px_55px_-32px_var(--gold)]">
            <p className="font-accent text-xs uppercase tracking-[0.25em] text-gold">Último dia do ano · na sede</p>
            <p className="mt-2 font-display text-3xl uppercase text-petrol-deep">Culto da Virada · 31/12 às 19h30</p>
            <p className="mt-1 text-petrol-deep/70">Encerre o ano conosco na sede da Missão Apostólica.</p>
          </div>
        </div>
      </section>

      {/* GALERIA RECAP */}
      <section id="galeria" className="relative overflow-hidden bg-[radial-gradient(circle_at_50%_0%,oklch(0.9_0.03_85/28%),transparent_42%),linear-gradient(180deg,white,white)] px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl text-center">
          <Eyebrow>Recap CONF 26</Eyebrow>
          <h2 className="mb-10 mt-3 font-display text-5xl uppercase leading-none text-petrol-deep sm:text-6xl">Momentos da conferência</h2>
          <Recap slides={[
            { kicker: "12 e 13 de dezembro", title: "A chamada final", text: "Missões & Avivamento CONF 26.", ...(arts[0] ? { img: arts[0].url } : {}) },
            { kicker: "Ensino e perguntas e respostas", title: "Dois dias de Palavra", text: "Das 09h às 21h, na sede da Missão Apostólica.", ...(arts[1] ? { img: arts[1].url } : {}) },
            { kicker: "Álbum de fotos", title: "Reveja tudo", text: "Todas as fotos da conferência no Google Drive.", ...(arts[0] ? { img: arts[0].url } : {}), cta: { href: PHOTO_ALBUM, label: "Abrir álbum" } },
          ]} />
        </div>
      </section>

      {/* LOCAL */}
      <section id="local" className="bg-white px-5 py-20 sm:py-28">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[1fr_1.4fr] md:items-center">
          <div>
            <Eyebrow>Localização</Eyebrow>
            <h2 className="mt-3 font-display text-5xl uppercase leading-none text-petrol-deep">Sede da Missão Apostólica</h2>
            <p className="mt-4 text-lg text-petrol-deep/75">{PLACE}</p>
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${PIN}`} target="_blank" rel="noopener noreferrer" className={`${btnGhost} mt-6`}>Traçar rota</a>
          </div>
          <div className="h-80 overflow-hidden rounded-3xl border border-gold/35 shadow-[0_30px_70px_-35px_black] sm:h-96">
            <iframe title="Mapa da Sede da Missão Apostólica" src={`https://maps.google.com/maps?q=${MAP_QUERY}&z=17&output=embed`} className="h-full w-full saturate-[.82] contrast-[1.03]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="bg-white px-5 py-20 text-center text-primary-foreground sm:py-24">
        <Eyebrow>Redes sociais e contato</Eyebrow>
        <h2 className="mx-auto mt-3 max-w-xl font-display text-5xl uppercase leading-none">Fale com a gente</h2>
        <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
          <a href={INSTA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-primary-foreground px-7 py-4 shadow-xl font-display text-lg uppercase tracking-wider text-primary transition hover:opacity-90">Instagram oficial</a>
          <a href={WHATS} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full border-2 border-primary-foreground px-7 py-4 font-display text-lg uppercase tracking-wider transition hover:bg-primary-foreground/10">WhatsApp +55 21 98910-4858</a>
        </div>
        <a href={`https://wa.me/?text=${encodeURIComponent(INVITE)}`} target="_blank" rel="noopener noreferrer" className="mx-auto mt-3 inline-flex items-center justify-center rounded-md px-6 py-3 font-display text-lg uppercase tracking-wider underline underline-offset-4">Convidar amigos no WhatsApp</a>
        <a href={INSTA} target="_blank" rel="noopener noreferrer" className="mx-auto mt-10 block w-44 rounded-xl bg-background/0 p-0">
          <img src={qrCode.url} alt="QR Code do Instagram @missaoapostolicaimersao" width={176} height={176} className="h-44 w-44 rounded-xl bg-[oklch(1_0_0)] p-3 shadow-lg" />
          <span className="mt-3 block font-accent text-xs tracking-[0.2em]">@missaoapostolicaimersao</span>
        </a>
      </section>

      <footer className="bg-petrol-deep px-5 pb-28 pt-10 text-sm text-beige/75 lg:pb-10">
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
      <div className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-2 gap-2 rounded-full border border-beige/15 bg-petrol-deep/90 p-2 shadow-[0_24px_55px_-22px_black] backdrop-blur-xl lg:hidden">
        <a href="#virada" className="rounded-full bg-[linear-gradient(100deg,var(--ember),var(--gold))] px-4 py-3 text-center font-display text-base uppercase tracking-wider text-white">Virada 31/12</a>
        <a href="#musicas" className="rounded-full border border-beige/25 px-4 py-3 text-center font-display text-base uppercase tracking-wider text-beige">Playlist</a>
      </div>
    </div>
  );
}
