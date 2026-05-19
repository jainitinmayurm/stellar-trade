import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,black,transparent)]" />
      <div className="absolute left-1/2 top-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-primary/30 via-accent/20 to-success/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-5 pb-24 pt-20 sm:px-8 sm:pt-28 lg:pt-36">
        <div className="mx-auto max-w-3xl text-center animate-(--animate-fade-in)">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs text-muted-foreground glass">
            <Sparkles size={12} className="text-accent" />
            Real-time on-chain markets, zero friction
          </div>

          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="gradient-text">Trade the Future.</span>
            <br />
            <span className="text-foreground">Seamlessly.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base font-light leading-relaxed text-muted-foreground sm:text-lg">
            A cinematic, institutional-grade crypto exchange. Lightning execution,
            deep liquidity, and a dashboard built for the next generation of traders.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#trade"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground glow-primary transition-transform hover:scale-[1.03]"
            >
              Start Trading
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#markets"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent/60 hover:bg-secondary/60"
            >
              View Markets
            </a>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-4 sm:gap-8">
            {[
              { k: "$48.2B", v: "24h Volume" },
              { k: "320+", v: "Assets Listed" },
              { k: "2.1M", v: "Active Traders" },
            ].map((s) => (
              <div key={s.v} className="glass rounded-2xl p-4 sm:p-5">
                <div className="font-display text-xl font-semibold sm:text-2xl">{s.k}</div>
                <div className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground sm:text-xs">
                  {s.v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
