import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { MarketTicker } from "@/components/site/MarketTicker";
import { TradingDashboard } from "@/components/site/TradingDashboard";
import { Portfolio } from "@/components/site/Portfolio";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Nexus — Trade the Future. Seamlessly." },
      { name: "description", content: "A premium crypto exchange dashboard. Trade BTC, ETH, SOL and more with a cinematic, glassmorphic interface." },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <MarketTicker />
        <TradingDashboard />
        <Portfolio />
      </main>
      <Footer />
    </div>
  );
}
