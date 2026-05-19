export type Coin = {
  symbol: string;
  name: string;
  price: number;
  change: number;
  color: string;
};

export const coins: Coin[] = [
  { symbol: "BTC", name: "Bitcoin", price: 68421.55, change: 2.41, color: "#F7931A" },
  { symbol: "ETH", name: "Ethereum", price: 3845.12, change: 1.82, color: "#627EEA" },
  { symbol: "SOL", name: "Solana", price: 184.27, change: -3.14, color: "#14F195" },
  { symbol: "BNB", name: "BNB", price: 612.4, change: 0.93, color: "#F0B90B" },
  { symbol: "XRP", name: "XRP", price: 0.5421, change: -1.27, color: "#00AAE4" },
  { symbol: "ADA", name: "Cardano", price: 0.4612, change: 4.12, color: "#0033AD" },
  { symbol: "AVAX", name: "Avalanche", price: 38.91, change: 5.74, color: "#E84142" },
  { symbol: "DOGE", name: "Dogecoin", price: 0.1521, change: -2.21, color: "#C2A633" },
];

export const transactions = [
  { type: "Buy", asset: "BTC", amount: 0.0421, value: 2882.43, time: "2m ago", status: "Filled" },
  { type: "Sell", asset: "ETH", amount: 1.25, value: 4806.4, time: "18m ago", status: "Filled" },
  { type: "Buy", asset: "SOL", amount: 12.4, value: 2284.95, time: "1h ago", status: "Filled" },
  { type: "Buy", asset: "AVAX", amount: 24.0, value: 933.84, time: "4h ago", status: "Filled" },
  { type: "Sell", asset: "DOGE", amount: 1200, value: 182.52, time: "Yesterday", status: "Filled" },
];

export const holdings = [
  { symbol: "BTC", name: "Bitcoin", qty: 0.842, value: 57610.94, allocation: 54 },
  { symbol: "ETH", name: "Ethereum", qty: 6.21, value: 23878.19, allocation: 22 },
  { symbol: "SOL", name: "Solana", qty: 84.0, value: 15478.68, allocation: 14 },
  { symbol: "AVAX", name: "Avalanche", qty: 110, value: 4280.1, allocation: 6 },
  { symbol: "USDC", name: "USD Coin", qty: 4290, value: 4290, allocation: 4 },
];

// Generate pseudo candlestick data
export const candles = Array.from({ length: 48 }, (_, i) => {
  const base = 67000 + Math.sin(i / 3.4) * 900 + i * 28;
  const open = base + (Math.random() - 0.5) * 250;
  const close = base + (Math.random() - 0.5) * 350;
  const high = Math.max(open, close) + Math.random() * 220;
  const low = Math.min(open, close) - Math.random() * 220;
  return { i, open, close, high, low };
});
