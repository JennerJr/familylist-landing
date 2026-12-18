import Image from "next/image";
import LiveDemo from "@/components/LiveDemo";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "#demo";
const ANDROID_URL =
  process.env.NEXT_PUBLIC_ANDROID_URL ?? "https://play.google.com/store/apps/details?id=com.dots.familyList";

const LISTS = [
  {
    emoji: "🛒",
    title: "Compras",
    tone: "bg-terracotta-soft",
    text: "Quantidade, unidade e corredor do mercado. Veja quanto já está no carrinho e quanto falta antes de chegar ao caixa.",
    chips: ["kg · L · un", "Por corredor", "Total estimado"],
  },
  {
    emoji: "🏡",
    title: "Afazeres",
    tone: "bg-sage-soft",
    text: "Defina prioridade, prazo e quem é o responsável. Ninguém precisa perguntar duas vezes quem vai lavar a louça.",
    chips: ["Prioridade", "Prazo", "Delegar"],
  },
  {
    emoji: "🎯",
    title: "Metas da família",
    tone: "bg-honey-soft",
    text: "Viagem, reserva de emergência ou o videogame novo: acompanhe o progresso juntos, com alvo e prazo claros.",
    chips: ["Valor-alvo", "Progresso", "Responsável"],
  },
];

const STEPS = [
  { n: "1", title: "Crie uma lista", text: "Escolha entre compras, afazeres ou metas e adicione os primeiros itens em segundos." },
  { n: "2", title: "Convide pelo código", text: "Cada lista tem um código curto como MERC26. Mande no WhatsApp — basta o apelido para entrar." },
  { n: "3", title: "Acompanhe ao vivo", text: "Cada item marcado mostra quem marcou e quando. Tudo sincroniza na hora, em todos os celulares." },
];

const FAQ = [
  {
    q: "Meus familiares precisam criar conta?",
    a: "Não. Quem recebe o convite entra só com o nome ou apelido. Se quiser, vincula um e-mail depois no perfil.",
  },
  {
    q: "Funciona no iPhone, Android e computador?",
    a: "Sim. O FamilyList roda no Android, no iOS e direto no navegador, sempre sincronizado em tempo real.",
  },
  {
    q: "Posso controlar quem edita a lista?",
    a: "Pode. Cada membro é Criador, Editor (adiciona e marca itens) ou Visualizador (apenas acompanha).",
  },
  {
    q: "Quanto custa?",
    a: "As listas compartilhadas são gratuitas. Recursos extras, como temas personalizados e estatísticas, fazem parte do plano PRO.",
  },
];

function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#" className={`flex items-center gap-2.5 ${className}`} aria-label="FamilyList — início">
      <Image src="/logo.svg" alt="" width={36} height={36} className="rounded-xl shadow-card" />
      <span className="font-display text-xl font-extrabold tracking-tight">
        Family<span className="text-terracotta">List</span>
      </span>
    </a>
  );
}

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-sand/50 bg-linen/80 backdrop-blur-md">
        <nav className="container-page flex h-16 items-center justify-between">
          <Logo />
          <div className="hidden items-center gap-8 text-sm font-medium text-stone md:flex">
            <a href="#listas" className="transition-colors hover:text-terracotta">Listas</a>
            <a href="#como-funciona" className="transition-colors hover:text-terracotta">Como funciona</a>
            <a href="#demo" className="transition-colors hover:text-terracotta">Demo</a>
            <a href="#faq" className="transition-colors hover:text-terracotta">Dúvidas</a>
          </div>
          <a id="nav-cta" href={APP_URL} className="btn-primary px-5 py-2 text-sm">
            Começar grátis
          </a>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="container-page grid items-center gap-12 pb-20 pt-14 md:grid-cols-[1.05fr_1fr] md:pt-20 lg:gap-16">
          <div className="animate-rise">
            <p className="eyebrow">Listas em família, com leveza</p>
            <h1 className="mt-4 text-[2.6rem] font-black leading-[1.05] sm:text-6xl">
              A casa toda na mesma lista.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone">
              Compras, afazeres e metas compartilhadas em tempo real. Quem marcou, quando marcou e o que ainda
              falta — sem aquele grupo de WhatsApp cheio de “já comprou o leite?”.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a id="hero-cta-primary" href={APP_URL} className="btn-primary">
                Criar minha lista
                <svg viewBox="0 0 20 20" className="size-4" fill="currentColor" aria-hidden>
                  <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.64l-3.22-3.22a.75.75 0 111.06-1.06l4.5 4.5a.75.75 0 010 1.06l-4.5 4.5a.75.75 0 11-1.06-1.06l3.22-3.22H3.75A.75.75 0 013 10z" clipRule="evenodd" />
                </svg>
              </a>
              <a id="hero-cta-android" href={ANDROID_URL} className="btn-ghost" target="_blank" rel="noopener noreferrer">
                Baixar para Android
              </a>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-sand pt-6">
              {[
                ["3", "tipos de lista"],
                ["6", "letras para convidar"],
                ["0", "cadastros obrigatórios"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display text-3xl font-black text-espresso">{n}</dd>
                  <dd className="mt-1 text-xs leading-snug text-muted">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative animate-rise [animation-delay:120ms]">
            <div className="relative overflow-hidden rounded-[2rem] shadow-float ring-1 ring-sand/60">
              <Image
                src="/hero.jpg"
                alt="Família organizando as compras na cozinha enquanto o pai confere a lista no celular"
                width={1152}
                height={864}
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="h-auto w-full object-cover"
              />
            </div>
            {/* Floating notification cards */}
            <div className="absolute -bottom-6 -left-4 w-64 animate-float rounded-2xl bg-white/95 p-4 shadow-float ring-1 ring-sand/60 backdrop-blur sm:-left-8">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-full bg-sage text-white">
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                </span>
                <div className="text-sm leading-tight">
                  <p className="font-semibold">Leite integral · 6 L</p>
                  <p className="text-xs text-sage">Marcado por 🧔🏻‍♂️ Roberto às 15:42</p>
                </div>
              </div>
            </div>
            <div className="absolute -right-3 -top-5 hidden rounded-2xl bg-white/95 px-4 py-3 shadow-float ring-1 ring-sand/60 backdrop-blur [animation-delay:1.5s] animate-float sm:block">
              <p className="text-xs text-muted">Meta: Viagem de julho</p>
              <div className="mt-1.5 h-1.5 w-40 rounded-full bg-cream">
                <div className="h-full w-[68%] rounded-full bg-honey" />
              </div>
              <p className="mt-1 text-xs font-semibold text-honey-dark">R$ 1.020 de R$ 1.500</p>
            </div>
          </div>
        </section>

        {/* List types */}
        <section id="listas" className="border-y border-sand/60 bg-white/60 py-20 sm:py-24">
          <div className="container-page">
            <div className="max-w-2xl">
              <p className="eyebrow">Três listas, um só lugar</p>
              <h2 className="mt-3 text-3xl font-black sm:text-4xl">Cada lista pensa do jeito que sua família vive.</h2>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {LISTS.map((l) => (
                <article
                  key={l.title}
                  className="card group p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-float"
                >
                  <span className={`grid size-14 place-items-center rounded-2xl text-3xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${l.tone}`}>
                    {l.emoji}
                  </span>
                  <h3 className="mt-6 text-xl font-extrabold">{l.title}</h3>
                  <p className="mt-2 leading-relaxed text-stone">{l.text}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {l.chips.map((c) => (
                      <li key={c} className="rounded-full bg-linen px-3 py-1 text-xs font-medium text-stone ring-1 ring-sand">
                        {c}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="como-funciona" className="container-page py-20 sm:py-24">
          <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
            <div>
              <p className="eyebrow">Como funciona</p>
              <h2 className="mt-3 text-3xl font-black sm:text-4xl">Do convite ao carrinho em menos de um minuto.</h2>
              <p className="mt-4 leading-relaxed text-stone">
                Sem formulários longos e sem senha para a vovó decorar. Compartilhe um código e pronto: todos veem a
                mesma lista, atualizada na hora.
              </p>
            </div>
            <ol className="relative space-y-4">
              {STEPS.map((s) => (
                <li key={s.n} className="card flex gap-5 p-6 transition-colors hover:bg-linen">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-terracotta font-display text-lg font-black text-white shadow-[0_6px_14px_-4px_rgba(217,107,67,0.6)]">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold">{s.title}</h3>
                    <p className="mt-1 leading-relaxed text-stone">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Live demo */}
        <section id="demo" className="bg-espresso py-20 text-linen sm:py-24">
          <div className="container-page grid items-center gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
            <div>
              <p className="eyebrow text-terracotta-light">Experimente agora</p>
              <h2 className="mt-3 text-3xl font-black text-linen sm:text-4xl">Veja a família marcando itens ao vivo.</h2>
              <p className="mt-4 leading-relaxed text-sand">
                Toque nos itens para marcar como comprados ou use <strong className="text-white">⚡ Simular familiar</strong>{" "}
                para ver alguém da casa adicionando e riscando coisas da lista em tempo real — exatamente como no app.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-sand">
                {["Quem marcou e a que horas", "Total no carrinho x estimado", "Sincronização instantânea entre aparelhos"].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <span className="grid size-5 place-items-center rounded-full bg-sage text-white">
                      <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-espresso">
              <LiveDemo />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="container-page py-20 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <p className="eyebrow text-center">Dúvidas frequentes</p>
            <h2 className="mt-3 text-center text-3xl font-black sm:text-4xl">Tudo o que você quer saber</h2>
            <div className="mt-10 space-y-3">
              {FAQ.map((f, i) => (
                <details key={f.q} id={`faq-${i}`} className="card group p-0 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-semibold">
                    {f.q}
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-linen text-terracotta transition-transform duration-300 group-open:rotate-45">
                      <svg viewBox="0 0 20 20" className="size-4" fill="currentColor" aria-hidden><path d="M10 4a.75.75 0 01.75.75v4.5h4.5a.75.75 0 010 1.5h-4.5v4.5a.75.75 0 01-1.5 0v-4.5h-4.5a.75.75 0 010-1.5h4.5v-4.5A.75.75 0 0110 4z" /></svg>
                    </span>
                  </summary>
                  <p className="px-6 pb-6 leading-relaxed text-stone">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="container-page pb-24">
          <div className="relative overflow-hidden rounded-[2rem] bg-terracotta px-8 py-14 text-center shadow-float sm:px-16 sm:py-20">
            <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-terracotta-light/50 blur-2xl" />
            <div aria-hidden className="pointer-events-none absolute -bottom-20 -left-10 size-72 rounded-full bg-terracotta-dark/50 blur-2xl" />
            <h2 className="relative text-3xl font-black text-white sm:text-5xl">Menos recado, mais tempo juntos.</h2>
            <p className="relative mx-auto mt-4 max-w-xl text-lg text-terracotta-soft">
              Crie sua primeira lista em segundos e convide a família com um código.
            </p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-3">
              <a id="final-cta" href={APP_URL} className="btn bg-white text-terracotta-dark shadow-float hover:-translate-y-0.5 hover:bg-linen">
                Começar grátis
              </a>
              <a href={ANDROID_URL} target="_blank" rel="noopener noreferrer" className="btn text-white ring-1 ring-white/50 hover:bg-white/10">
                Google Play
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-sand/60 py-10">
        <div className="container-page flex flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
          <Logo className="scale-90" />
          <p>© {new Date().getFullYear()} FamilyList. Feito com carinho para famílias brasileiras.</p>
        </div>
      </footer>
    </>
  );
}
