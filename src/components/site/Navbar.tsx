import { useEffect, useState } from "react";
import { Wallet, Menu, X } from "lucide-react";

const links = [
  { name: "Trade", href: "#trade" },
  { name: "Markets", href: "#markets" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Learn", href: "#learn" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-strong" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#" className="flex items-center gap-2">
          <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-primary to-accent glow-primary">
            <span className="text-[13px] font-bold text-primary-foreground">N</span>
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">Nexus</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.name}>
              <a
                href={l.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button className="group hidden items-center gap-2 rounded-full border border-border bg-secondary/40 px-4 py-2 text-sm font-medium text-foreground transition-all hover:border-primary/60 hover:bg-secondary/60 hover:shadow-[0_0_24px_-4px_var(--primary)] md:inline-flex">
            <Wallet size={16} className="transition-transform group-hover:rotate-[-6deg]" />
            Connect Wallet
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass-strong border-t border-border md:hidden">
          <ul className="flex flex-col p-4">
            {links.map((l) => (
              <li key={l.name}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-3 text-sm text-muted-foreground hover:bg-secondary/40 hover:text-foreground"
                >
                  {l.name}
                </a>
              </li>
            ))}
            <li className="mt-2">
              <button className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground glow-primary">
                <Wallet size={16} /> Connect Wallet
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
