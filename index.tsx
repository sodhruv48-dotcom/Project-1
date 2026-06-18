import { createFileRoute } from "@tanstack/react-router";
import heroEmbassy from "@/assets/hero-embassy.jpg";
import newsBrussels from "@/assets/news-brussels.jpg";
import newsTokyo from "@/assets/news-tokyo.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Sovereign — Independent global journalism" },
      {
        name: "description",
        content:
          "Editorial-grade reporting on world affairs, politics, business, technology, and culture from The Sovereign.",
      },
      { property: "og:title", content: "The Sovereign — Independent global journalism" },
      {
        property: "og:description",
        content:
          "Editorial-grade reporting on world affairs, politics, business, technology, and culture.",
      },
    ],
  }),
  component: Index,
});

const NAV = ["World", "Politics", "Business", "Tech", "Culture", "Opinion"];

const TICKER = [
  { name: "FTSE 100", val: "+0.42%", tone: "text-primary" },
  { name: "S&P 500", val: "+1.12%", tone: "text-emerald-700" },
  { name: "BTC/USD", val: "-2.15%", tone: "text-primary" },
  { name: "NIKKEI 225", val: "+0.85%", tone: "text-emerald-700" },
  { name: "GOLD", val: "0.00%", tone: "text-muted-foreground" },
  { name: "EUR/USD", val: "+0.18%", tone: "text-emerald-700" },
  { name: "BRENT", val: "-0.94%", tone: "text-primary" },
  { name: "DAX", val: "+0.56%", tone: "text-emerald-700" },
];

const SIDE_STORIES = [
  {
    kicker: "Analysis",
    title: "Why the Silicon Valley 'Correction' is Actually a Structural Shift",
    deck: "The era of growth-at-all-costs has ended, replaced by a ruthless focus on unit economics and AI hardware.",
  },
  {
    kicker: "Tech Watch",
    title: "The Quantum Horizon: First Commercial-Grade Processor Announced",
  },
  {
    kicker: "Culture",
    title: "Reviving the Avant-Garde: A New Wave of Cinema from the Levant",
  },
];

const RIVER = [
  {
    img: newsBrussels,
    time: "14:12 — Brussels",
    title: "EU Proposes New Regulations for Deep-Sea Mining Corridors",
    deck: "Member states debate the environmental cost versus strategic resource independence.",
    alt: "European parliament building in Brussels",
  },
  {
    img: newsTokyo,
    time: "13:45 — Tokyo",
    title: "Yen Stabilizes as Central Bank Signals End to Ultra-Loose Policy",
    deck: "Global investors pivot back to Japanese bonds after a decade of stagnation.",
    alt: "Tokyo financial district skyline at dawn",
  },
];

const COLUMNISTS = [
  { name: "Marcus Thorne", title: "The Death of the Centrist Dream and What Comes Next" },
  { name: "Sasha Mendeleev", title: "Why Your Privacy is the Only Currency That Still Matters" },
  { name: "Jian Wu", title: "Architectural Humility in the Age of Giga-Cities" },
];

function Index() {
  const tickerItems = [...TICKER, ...TICKER];
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/10">
      <header className="sticky top-0 z-50 bg-background border-b border-foreground">
        <div className="flex items-center h-10 border-b border-foreground/5 overflow-hidden">
          <div className="px-4 h-full flex items-center bg-foreground text-background font-mono text-[10px] tracking-widest uppercase shrink-0 z-10">
            Live Markets
          </div>
          <div className="flex-1 overflow-hidden">
            <div className="flex gap-8 px-6 font-mono text-[10px] whitespace-nowrap w-max animate-[ticker-slide_40s_linear_infinite]">
              {tickerItems.map((t, i) => (
                <span key={i} className="flex items-center gap-2">
                  {t.name} <span className={t.tone}>{t.val}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center py-6 gap-6">
            <h1 className="font-display italic font-extrabold text-5xl tracking-tighter">
              The Sovereign
            </h1>
            <div className="flex w-full justify-between items-center border-y border-foreground/10 py-3">
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground hidden md:block">
                Monday, May 12, 2025
              </div>
              <ul className="flex gap-4 md:gap-8 text-[11px] font-medium uppercase tracking-widest">
                {NAV.map((n) => (
                  <li
                    key={n}
                    className={`hover:text-primary transition-colors cursor-pointer ${
                      n === "Politics" ? "underline underline-offset-4 decoration-primary" : ""
                    }`}
                  >
                    {n}
                  </li>
                ))}
              </ul>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground hidden md:block">
                London 14:32
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <section className="grid grid-cols-12 gap-10 border-b border-foreground pb-12 animate-[reveal-up_0.8s_var(--ease-out-expo)_both]">
          <article className="col-span-12 lg:col-span-8 group cursor-pointer">
            <div className="w-full aspect-[16/9] bg-secondary outline outline-1 -outline-offset-1 outline-foreground/5 overflow-hidden mb-6">
              <img
                src={heroEmbassy}
                alt="A modern glass embassy building at dusk"
                width={1280}
                height={736}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="max-w-3xl">
              <span className="text-primary font-mono text-[10px] uppercase tracking-widest mb-3 block">
                International Relations
              </span>
              <h2 className="font-display text-4xl md:text-5xl leading-[1.1] mb-4 group-hover:underline decoration-1 underline-offset-8">
                The Silent Pivot: How Central Asia is Redrawing the Map of Global Energy Alliances
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed font-display italic text-pretty">
                As traditional corridors tighten, a new network of pipelines and diplomatic back-channels is emerging between Astana and Berlin, bypassing the old guard.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="size-8 bg-foreground rounded-full grid place-items-center text-[8px] text-background uppercase font-mono">
                  EL
                </div>
                <div className="text-[11px] uppercase tracking-tight">
                  <span className="font-bold">Elena Larsson</span>
                  <span className="text-muted-foreground mx-2">|</span>
                  <span className="text-muted-foreground italic">Foreign Correspondent, Almaty</span>
                </div>
              </div>
            </div>
          </article>

          <aside className="col-span-12 lg:col-span-4 flex flex-col gap-8">
            {SIDE_STORIES.map((s, i) => (
              <div
                key={s.title}
                className={i < SIDE_STORIES.length - 1 ? "border-b border-foreground/10 pb-8" : ""}
              >
                <span className="text-muted-foreground font-mono text-[10px] uppercase tracking-widest mb-3 block">
                  {s.kicker}
                </span>
                <h3 className="font-display text-2xl leading-tight hover:text-primary transition-colors cursor-pointer">
                  {s.title}
                </h3>
                {s.deck && <p className="mt-2 text-sm text-muted-foreground">{s.deck}</p>}
              </div>
            ))}
          </aside>
        </section>

        <section className="grid grid-cols-12 gap-10 pt-12">
          <div className="col-span-12 lg:col-span-9">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] mb-8 flex items-center gap-4">
              The Latest News
              <span className="h-px bg-foreground/10 flex-grow" />
            </h4>

            <div className="space-y-12">
              {RIVER.map((a) => (
                <article key={a.title} className="grid grid-cols-12 gap-6 group cursor-pointer">
                  <div className="col-span-12 sm:col-span-4 h-48 bg-secondary outline outline-1 -outline-offset-1 outline-foreground/5 overflow-hidden">
                    <img
                      src={a.img}
                      alt={a.alt}
                      loading="lazy"
                      width={800}
                      height={512}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="col-span-12 sm:col-span-8">
                    <div className="text-[10px] font-mono text-muted-foreground mb-2">{a.time}</div>
                    <h4 className="font-display text-2xl mb-2 group-hover:text-primary transition-colors">
                      {a.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">{a.deck}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="col-span-12 lg:col-span-3 bg-secondary p-6 border-l border-foreground/5">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] mb-8">Columnists</h4>
            <div className="space-y-10">
              {COLUMNISTS.map((c) => (
                <div key={c.name} className="group cursor-pointer">
                  <div className="text-xs font-bold uppercase mb-1">{c.name}</div>
                  <h5 className="font-display italic text-lg leading-tight group-hover:text-primary transition-colors">
                    {c.title}
                  </h5>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-foreground/10">
              <button className="w-full py-4 border border-foreground font-mono text-[10px] uppercase tracking-widest hover:bg-foreground hover:text-background transition-colors">
                Subscribe Now
              </button>
            </div>
          </aside>
        </section>
      </main>

      <footer className="mt-20 border-t border-foreground bg-foreground text-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-4">
            <h2 className="font-display italic font-extrabold text-4xl tracking-tighter mb-4">
              The Sovereign
            </h2>
            <p className="text-background/60 text-sm max-w-xs font-display">
              Independent, fearless journalism since 1922. Tracking the pulse of global affairs through a lens of rigor and aesthetic precision.
            </p>
          </div>
          <div className="col-span-6 lg:col-span-2">
            <div className="font-mono text-[10px] uppercase tracking-widest text-background/50 mb-6">
              Sections
            </div>
            <ul className="space-y-3 text-sm">
              {["World News", "Global Economy", "Politics", "Technology"].map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-background/70">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-6 lg:col-span-2">
            <div className="font-mono text-[10px] uppercase tracking-widest text-background/50 mb-6">
              Company
            </div>
            <ul className="space-y-3 text-sm">
              {["About Us", "Contact", "Careers", "Privacy"].map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-background/70">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-4">
            <div className="font-mono text-[10px] uppercase tracking-widest text-background/50 mb-6">
              Newsletter
            </div>
            <form
              className="flex border-b border-background/20 pb-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="email@address.com"
                aria-label="Email address"
                className="bg-transparent w-full text-sm outline-none border-none placeholder:text-background/40 font-mono"
              />
              <button className="font-mono text-[10px] uppercase tracking-widest">Join</button>
            </form>
          </div>
        </div>
      </footer>
    </div>
  );
}