import { candles } from "@/lib/mock-data";

export function CandleChart() {
  const width = 720;
  const height = 280;
  const padX = 12;
  const padY = 16;
  const lows = candles.map((c) => c.low);
  const highs = candles.map((c) => c.high);
  const min = Math.min(...lows);
  const max = Math.max(...highs);
  const range = max - min || 1;
  const cw = (width - padX * 2) / candles.length;
  const y = (v: number) => padY + ((max - v) / range) * (height - padY * 2);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-full w-full"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="bgGlow" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.72 0.21 295)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="oklch(0.72 0.21 295)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {[0.25, 0.5, 0.75].map((p) => (
        <line
          key={p}
          x1={padX}
          x2={width - padX}
          y1={padY + p * (height - padY * 2)}
          y2={padY + p * (height - padY * 2)}
          stroke="oklch(1 0 0 / 0.06)"
          strokeDasharray="3 4"
        />
      ))}

      {/* trend area */}
      <path
        d={
          `M ${padX} ${y(candles[0].close)} ` +
          candles
            .map((c, i) => `L ${padX + i * cw + cw / 2} ${y(c.close)}`)
            .join(" ") +
          ` L ${width - padX} ${height - padY} L ${padX} ${height - padY} Z`
        }
        fill="url(#bgGlow)"
      />

      {candles.map((c, i) => {
        const up = c.close >= c.open;
        const color = up ? "oklch(0.78 0.22 145)" : "oklch(0.68 0.26 18)";
        const x = padX + i * cw + cw / 2;
        const top = y(Math.max(c.open, c.close));
        const bot = y(Math.min(c.open, c.close));
        return (
          <g key={i}>
            <line x1={x} x2={x} y1={y(c.high)} y2={y(c.low)} stroke={color} strokeWidth={1} />
            <rect
              x={x - cw * 0.32}
              y={top}
              width={cw * 0.64}
              height={Math.max(bot - top, 1.5)}
              fill={color}
              rx={1.2}
            />
          </g>
        );
      })}
    </svg>
  );
}
