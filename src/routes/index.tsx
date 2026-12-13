import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ConfLogo } from "../components/ConfLogo";
import churchLogo from "../assets/missao-apostolica-imersao.png.asset.json";
const artMap = import.meta.glob<{ url: string }>("../assets/gallery/*.asset.json", { eager: true, import: "default" });
const arts = [1, 8].map((n) => artMap[`../assets/gallery/arte-conf26-${n}.webp.asset.json`]!);
const art = (n: number) => artMap[`../assets/gallery/arte-conf26-${n}.webp.asset.json`]!.url;
const PRESENCAS = [["Ap. Washington Arruda", 3], ["Pr. Wagner", 6], ["Pr. Zeca", 5], ["Diva Alves", 2], ["Ministério de Louvor MAI", 4]] as const;
const GCAL = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("Missões & Avivamento CONF 26 — A Chamada Final")}&dates=20261212T120000Z/20261214T000000Z&ctz=America/Sao_Paulo&details=${encodeURIComponent("12 e 13 de dezembro de 2026, das 09h às 21h. Entrada gratuita.")}&location=${encodeURIComponent("Missão Apostólica Imersão em Apolo III")}`;
const INVITE = "Vamos juntos na Missões & Avivamento CONF 26 — A Chamada Final? 12 e 13 de dezembro de 2026, das 09h às 21h, na sede da Missão Apostólica. Entrada gratuita!";
const FAQ = [
  ["A entrada é gratuita?", "Sim. Todos podem participar, mas participar é diferente de estar credenciado."],
  ["O que o credenciamento garante?", "Alimentação completa no local, participação nos sorteios, retirada do kit oficial e envio de perguntas com participação ativa nos painéis."],
  ["Haverá alimentação no local?", "Sim, a alimentação completa é garantida para quem fizer o credenciamento."],
  ["Sou aluno da EMAMU. Preciso ir?", "Sim. A presença na conferência é obrigatória para a confirmação da matrícula na EMAMU (Escola Ministerial)."],
] as const;

function downloadIcs() {
  const ics = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//CONF26//PT","BEGIN:VEVENT","UID:conf26-missao-apostolica","DTSTAMP:20261201T000000Z","DTSTART:20261212T120000Z","DTEND:20261214T000000Z","SUMMARY:Missões & Avivamento CONF 26 — A Chamada Final","LOCATION:Missão Apostólica Imersão em Apolo III","DESCRIPTION:12 e 13 de dezembro\\, das 09h às 21h. Entrada gratuita.","BEGIN:VALARM","TRIGGER:-P1D","ACTION:DISPLAY","DESCRIPTION:CONF 26 amanhã","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  a.download = "conf26.ics";
  document.body.appendChild(a); a.click(); a.remove();
}

function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.8);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-petrol-deep/90 p-3 backdrop-blur-md transition-transform duration-300 md:hidden ${show ? "translate-y-0" : "translate-y-full"}`} aria-hidden={!show}>
      <a href={FORM} target="_blank" rel="noopener noreferrer" tabIndex={show ? 0 : -1} className="flex w-full items-center justify-center rounded-md bg-primary py-3 font-display text-lg uppercase tracking-wider text-primary-foreground">Garantir minha inscrição</a>
    </div>
  );
}
import qrCode from "../assets/instagram-qrcode.png.asset.json";

const FORM = "https://docs.google.com/forms/d/e/1FAIpQLSeeyqeftvWFhW7WZuZbLGfstyGvdqImtR4A6tk-d9VRsNQAHg/viewform?usp=publish-editor";
const INSTA = "https://www.instagram.com/missaoapostolicaimersao?avpt=MTI2aGZteDFhN2RzMQ==";
const WHATS = "https://wa.me/5521989104858";
// Local definido pelo nome do lugar no Google Maps (o endereço/CEP escrito levava a lugares errados).
const PLACE = "Missão Apostólica Imersão em Apolo III";
const PIN = encodeURIComponent("Missão Apostolica Imersão em Apolo III, São Gonçalo - RJ");
import { countdownState } from "../lib/countdown";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Missões & Avivamento CONF 26 — A Chamada Final" },
      { name: "description", content: "12 e 13 de dezembro de 2026, das 09h às 21h, na sede da Missão Apostólica em São Gonçalo — RJ. Entrada gratuita, faça seu credenciamento." },
      { property: "og:title", content: "Missões & Avivamento CONF 26 — A Chamada Final" },
      { property: "og:description", content: "12 e 13 de dezembro de 2026 na sede da Missão Apostólica. Entrada gratuita." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "https://httpsmissoeseavivamentoconf26achmadafinal.lovable.app/__l5e/assets-v1/6f377840-5fce-4361-8aed-cf822a26de1c/og-conf26.jpg" },
      { name: "twitter:image", content: "https://httpsmissoeseavivamentoconf26achmadafinal.lovable.app/__l5e/assets-v1/6f377840-5fce-4361-8aed-cf822a26de1c/og-conf26.jpg" },
      { property: "og:url", content: "https://httpsmissoeseavivamentoconf26achmadafinal.lovable.app/" },
    ],
    links: [{ rel: "canonical", href: "https://httpsmissoeseavivamentoconf26achmadafinal.lovable.app/" }],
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
  const links = [["#sobre","Sobre"],["#programacao","Programação"],["#credenciamento","Credenciamento"],["#presencas","Presenças"],["#galeria","Galeria"],["#local","Local"],["#contato","Contato"]];
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-petrol-deep/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a href="#topo" className="font-script text-3xl text-beige">Missões</a>
        <nav className="hidden gap-6 md:flex">
          {links.map(([h, l]) => <a key={h} href={h} className="font-accent text-xs uppercase tracking-[0.25em] text-muted-foreground transition hover:text-beige">{l}</a>)}
        </nav>
        <a href={FORM} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-md bg-primary px-4 py-2 font-display text-sm uppercase tracking-wider text-primary-foreground hover:bg-gold">Inscrição</a>
      </div>
    </header>
  );
}

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Nav />
      <StickyCta />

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
            <a href={FORM} target="_blank" rel="noopener noreferrer" className={btnPrimary}>Garantir minha inscrição</a>
            <a href="#programacao" className={btnGhost}>Conhecer a programação</a>
          </div>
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

      {/* PROGRAMAÇÃO */}
      <section id="programacao" className="relative px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <Eyebrow>Programação e informações</Eyebrow>
          <h2 className="mt-3 font-display text-5xl uppercase leading-none text-beige sm:text-6xl">Dois dias de conferência</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[["12 e 13", "de dezembro"],["09h–21h","programação"],["Sede","da Missão Apostólica"]].map(([a,b]) => (
              <div key={b} className="rounded-lg border border-border bg-card p-6">
                <div className="font-display text-4xl text-gold">{a}</div>
                <div className="mt-1 font-accent text-xs uppercase tracking-[0.25em] text-muted-foreground">{b}</div>
              </div>
            ))}
          </div>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {[["Períodos de ensino","Momentos dedicados à Palavra e à formação ministerial."],["Mesas-redondas","Painéis estruturados sobre missões e avivamento."],["Perguntas aos preletores","Participação direta do público durante os painéis."]].map(([t,d]) => (
              <li key={t} className="border-l-2 border-gold pl-5">
                <h3 className="font-display text-2xl uppercase text-beige">{t}</h3>
                <p className="mt-1 text-muted-foreground">{d}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={GCAL} target="_blank" rel="noopener noreferrer" className={btnGhost}>Salvar no Google Agenda</a>
            <button type="button" onClick={downloadIcs} className={btnGhost}>Salvar na agenda do iPhone</button>
          </div>
        </div>
      </section>

      {/* CREDENCIAMENTO */}
      <section id="credenciamento" className="relative bg-petrol-deep px-5 py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0" style={{ background: "var(--glow)" }} />
        <div className="relative mx-auto max-w-5xl">
          <Eyebrow>Credenciamento e EMAMU</Eyebrow>
          <h2 className="mt-3 font-display text-5xl uppercase leading-none text-beige sm:text-6xl">Entrada gratuita</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Todos podem participar, mas participar é diferente de estar credenciado. O credenciamento garante:</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {["Alimentação completa no local","Participação nos sorteios","Retirada do kit oficial","Envio de perguntas e participação ativa nos painéis"].map((i) => (
              <li key={i} className="flex items-start gap-3 rounded-lg border border-border bg-card/70 p-5">
                <span className="mt-0.5 shrink-0 text-gold">✦</span><span className="font-semibold">{i}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-lg border border-gold/50 bg-gold/10 p-6">
            <p className="font-display text-xl uppercase tracking-wide text-gold">Alunos EMAMU</p>
            <p className="mt-1">A presença na conferência é obrigatória para a confirmação da matrícula na EMAMU (Escola Ministerial).</p>
          </div>
          <a href={FORM} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} mt-10 w-full sm:w-auto`}>Garantir minha inscrição</a>
        </div>
      </section>

      {/* PRESENÇAS */}
      <section id="presencas" className="px-5 pt-20 sm:pt-28">
        <div className="mx-auto max-w-5xl">
          <Eyebrow>Presenças confirmadas</Eyebrow>
          <h2 className="mt-3 font-display text-5xl uppercase leading-none text-beige sm:text-6xl">Quem estará conosco</h2>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {PRESENCAS.map(([n, i]) => (
              <li key={n} className="overflow-hidden rounded-lg border border-border bg-card">
                <img src={art(i)} alt={`Arte de presença confirmada: ${n}`} width={800} height={1132} loading="lazy" className="aspect-[800/1132] h-auto w-full object-cover" />
                <p className="p-3 text-center font-display text-lg uppercase leading-tight text-beige">{n}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* GALERIA */}
      <section id="galeria" className="py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-5">
          <Eyebrow>Galeria</Eyebrow>
          <h2 className="mt-3 font-display text-5xl uppercase leading-none text-beige sm:text-6xl">Artes da conferência</h2>
          <p className="mt-3 text-muted-foreground">Informações gerais e Santa Ceia.</p>
        </div>
        <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-[max(1.25rem,calc((100vw-64rem)/2))]">
          {arts.map((a, i) => (
            <a key={a.url} href={a.url} target="_blank" rel="noopener noreferrer" className="w-[72vw] max-w-[300px] shrink-0 snap-center overflow-hidden rounded-xl border border-border shadow-lg">
              <img src={a.url} alt={`Arte oficial da CONF 26, ${i + 1} de ${arts.length}`} width={800} height={1132} loading="lazy" className="aspect-[800/1132] h-auto w-full object-cover" />
            </a>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="duvidas" className="px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <Eyebrow>Perguntas frequentes</Eyebrow>
          <h2 className="mt-3 font-display text-5xl uppercase leading-none text-beige sm:text-6xl">Dúvidas</h2>
          <div className="mt-8 space-y-3">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group rounded-lg border border-border bg-card px-5 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">{q}<span className="shrink-0 text-gold transition group-open:rotate-45">+</span></summary>
                <p className="mt-3 text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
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

      <footer className="bg-petrol-deep px-5 pb-24 pt-10 md:pb-10 text-sm text-muted-foreground">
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
