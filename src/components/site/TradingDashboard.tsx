import { useState } from "react";
import { CandleChart } from "./CandleChart";
import { ArrowDownUp, Zap } from "lucide-react";

const timeframes = ["1H", "4H", "1D", "1W", "1M"];

export function TradingDashboard() {
  const [side, setSide] = useState<"Buy" | "Sell">("Buy");
  const [amount, setAmount] = useState("0.25");
  const [tf, setTf] = useState("1D");

  const price = 68421.55;
  const total = (parseFloat(amount || "0") * price).toLocaleString(undefined, {
    maximumFractionDigits: 2,
  });

  return (
    <section id="trade" className="relative py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 animate-(--animate-slide-up)">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Trading Dashboard
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Pro-grade execution. Glassy. Instant.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="font-mono text-foreground">BTC/USD</span>
            <span>·</span>
            <span className="text-success">+2.41%</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Chart */}
          <div className="glass-strong relative overflow-hidden rounded-3xl p-5 lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">
                  Bitcoin · BTC/USD
                </div>
                <div className="mt-1 flex items-baseline gap-3">
                  <span className="font-display text-3xl font-semibold tabular-nums">
                    ${price.toLocaleString()}
                  </span>
                  <span className="text-sm font-medium text-success">+$1,612.40 (+2.41%)</span>
                </div>
              </div>
              <div className="flex items-center gap-1 rounded-full border border-border bg-secondary/40 p-1">
                {timeframes.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTf(t)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                      tf === t
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 h-[300px] w-full">
              <CandleChart />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { l: "24h High", v: "$69,420.10" },
                { l: "24h Low", v: "$66,812.55" },
                { l: "24h Vol", v: "$2.84B" },
                { l: "Market Cap", v: "$1.34T" },
              ].map((s) => (
                <div key={s.l} className="rounded-xl border border-border bg-secondary/30 p-3">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    {s.l}
                  </div>
                  <div className="mt-1 font-mono text-sm">{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Trade */}
          <div className="glass-strong rounded-3xl p-5">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
                <Zap size={16} className="text-primary" /> Quick Trade
              </h3>
              <span className="text-xs text-muted-foreground">Spot</span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 rounded-full border border-border bg-secondary/40 p-1">
              {(["Buy", "Sell"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setSide(s)}
                  className={`rounded-full py-2 text-sm font-medium transition-all ${
                    side === s
                      ? s === "Buy"
                        ? "bg-success text-background glow-success"
                        : "bg-danger text-background"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <label className="text-[11px] uppercase tracking-wider text-muted-foreground">
                  Pay with
                </label>
                <div className="mt-1 flex items-center justify-between rounded-xl border border-border bg-secondary/30 px-3 py-2.5">
                  <span className="text-sm">USD</span>
                  <span className="font-mono text-xs text-muted-foreground">Bal: 12,420.00</span>
                </div>
              </div>

              <div className="flex justify-center">
                <button className="rounded-full border border-border bg-secondary/40 p-2 text-muted-foreground transition-colors hover:text-foreground">
                  <ArrowDownUp size={14} />
                </button>
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-wider text-muted-foreground">
                  Amount (BTC)
                </label>
                <input
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  inputMode="decimal"
                  className="mt-1 w-full rounded-xl border border-border bg-secondary/30 px-3 py-2.5 font-mono text-base outline-none transition-colors focus:border-primary/60"
                />
                <div className="mt-1 flex gap-2">
                  {["25%", "50%", "75%", "Max"].map((p) => (
                    <button
                      key={p}
                      className="flex-1 rounded-md border border-border bg-secondary/30 py-1 text-[11px] text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-secondary/20 p-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Price</span>
                  <span className="font-mono">${price.toLocaleString()}</span>
                </div>
                <div className="mt-1 flex justify-between">
                  <span className="text-muted-foreground">Fee (0.10%)</span>
                  <span className="font-mono">${(parseFloat(total.replace(/,/g, "")) * 0.001).toFixed(2)}</span>
                </div>
                <div className="mt-2 flex justify-between border-t border-border pt-2">
                  <span className="text-muted-foreground">Total</span>
                  <span className="font-mono text-sm text-foreground">${total}</span>
                </div>
              </div>

              <button
                className={`w-full rounded-xl py-3 text-sm font-semibold transition-transform hover:scale-[1.01] ${
                  side === "Buy"
                    ? "bg-primary text-primary-foreground glow-primary"
                    : "bg-danger text-background"
                }`}
              >
                {side} BTC
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
