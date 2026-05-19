import { coins } from "@/lib/mock-data";
import { TrendingDown, TrendingUp } from "lucide-react";

function formatPrice(p: number) {
  if (p >= 100) return p.toLocaleString(undefined, { maximumFractionDigits: 2 });
  return p.toLocaleString(undefined, { maximumFractionDigits: 4 });
}

function Card({ c }: { c: (typeof coins)[number] }) {
  const up = c.change >= 0;
  return (
    <div className="glass hover-lift mx-2 flex w-[230px] shrink-0 items-center gap-3 rounded-2xl px-4 py-3">
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold"
        style={{ background: `${c.color}22`, color: c.color, border: `1px solid ${c.color}55` }}
      >
        {c.symbol}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-sm font-medium">{c.name}</span>
          <span className="font-mono text-sm">${formatPrice(c.price)}</span>
        </div>
        <div className="mt-0.5 flex items-center justify-between">
          <span className="text-[11px] uppercase tracking-wider text-muted-foreground">{c.symbol}/USD</span>
          <span
            className={`inline-flex items-center gap-1 text-xs font-medium ${up ? "text-success" : "text-danger"}`}
          >
            {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {up ? "+" : ""}
            {c.change.toFixed(2)}%
          </span>
        </div>
      </div>
    </div>
  );
}

export function MarketTicker() {
  const loop = [...coins, ...coins];
  return (
    <section id="markets" className="relative py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex items-end justify-between">
          <div className="animate-(--animate-slide-up)">
            <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Live Market Updates
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Streaming prices across top assets — updated in real time.
            </p>
          </div>
          <span className="hidden items-center gap-2 text-xs text-muted-foreground sm:inline-flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-(--animate-pulse-glow) rounded-full bg-success" />
              <span className="relative h-2 w-2 rounded-full bg-success" />
            </span>
            Live
          </span>
        </div>
      </div>

      <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-(--animate-ticker)">
          {loop.map((c, i) => (
            <Card key={`${c.symbol}-${i}`} c={c} />
          ))}
        </div>
      </div>
    </section>
  );
}
