import { holdings, transactions } from "@/lib/mock-data";
import { ArrowDownLeft, ArrowUpRight, Eye } from "lucide-react";

export function Portfolio() {
  const total = holdings.reduce((s, h) => s + h.value, 0);
  return (
    <section id="portfolio" className="relative py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-8 animate-(--animate-slide-up)">
          <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Wallet & Portfolio
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Your assets, balances and recent activity at a glance.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="glass-strong relative overflow-hidden rounded-3xl p-6 lg:col-span-1">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gradient-to-br from-primary/40 to-accent/20 blur-3xl" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-muted-foreground">
                  Total Balance
                </span>
                <button className="text-muted-foreground transition-colors hover:text-foreground">
                  <Eye size={14} />
                </button>
              </div>
              <div className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                ${total.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </div>
              <div className="mt-2 text-sm">
                <span className="text-success">+$3,182.41</span>{" "}
                <span className="text-muted-foreground">today (+2.96%)</span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2">
                <button className="rounded-xl bg-primary py-2.5 text-sm font-medium text-primary-foreground glow-primary transition-transform hover:scale-[1.02]">
                  Deposit
                </button>
                <button className="rounded-xl border border-border bg-secondary/40 py-2.5 text-sm font-medium transition-colors hover:border-accent/60">
                  Withdraw
                </button>
              </div>

              <div className="mt-6">
                <div className="mb-3 text-[11px] uppercase tracking-wider text-muted-foreground">
                  Allocation
                </div>
                <div className="flex h-2 w-full overflow-hidden rounded-full bg-secondary/40">
                  {holdings.map((h, i) => (
                    <div
                      key={h.symbol}
                      style={{
                        width: `${h.allocation}%`,
                        background: [
                          "oklch(0.72 0.21 295)",
                          "oklch(0.7 0.2 230)",
                          "oklch(0.78 0.22 145)",
                          "oklch(0.78 0.18 60)",
                          "oklch(0.7 0.15 20)",
                        ][i % 5],
                      }}
                    />
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                  {holdings.map((h) => (
                    <span key={h.symbol}>
                      {h.symbol} <span className="text-foreground">{h.allocation}%</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="glass-strong rounded-3xl p-6 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold">Your Assets</h3>
              <a href="#" className="text-xs text-muted-foreground hover:text-foreground">
                View all
              </a>
            </div>

            <div className="mt-4 divide-y divide-border">
              {holdings.map((h) => (
                <div
                  key={h.symbol}
                  className="flex items-center justify-between py-3 transition-colors hover:bg-secondary/20"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-secondary/40 text-xs font-bold">
                      {h.symbol}
                    </div>
                    <div>
                      <div className="text-sm font-medium">{h.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {h.qty} {h.symbol}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-sm">
                      ${h.value.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </div>
                    <div className="text-xs text-muted-foreground">{h.allocation}% of portfolio</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold">Recent Transactions</h3>
                <a href="#" className="text-xs text-muted-foreground hover:text-foreground">
                  History
                </a>
              </div>
              <div className="space-y-2">
                {transactions.map((t, i) => {
                  const buy = t.type === "Buy";
                  return (
                    <div
                      key={i}
                      className="flex items-center justify-between rounded-xl border border-border bg-secondary/20 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-full ${
                            buy ? "bg-success/15 text-success" : "bg-danger/15 text-danger"
                          }`}
                        >
                          {buy ? <ArrowDownLeft size={14} /> : <ArrowUpRight size={14} />}
                        </div>
                        <div>
                          <div className="text-sm">
                            {t.type} <span className="font-medium">{t.asset}</span>
                          </div>
                          <div className="text-xs text-muted-foreground">{t.time}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono text-sm">
                          {buy ? "+" : "-"}
                          {t.amount} {t.asset}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          ${t.value.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
