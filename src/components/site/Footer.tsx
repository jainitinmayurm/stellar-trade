import { Github, Twitter, Linkedin, Send } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-12 border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-primary to-accent text-[13px] font-bold text-primary-foreground glow-primary">
              N
            </span>
            <span className="font-display text-base font-semibold">Nexus</span>
          </div>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-foreground">Terms</a></li>
            <li><a href="#" className="hover:text-foreground">Privacy</a></li>
            <li><a href="#" className="hover:text-foreground">Security</a></li>
            <li><a href="#" className="hover:text-foreground">API</a></li>
            <li><a href="#" className="hover:text-foreground">Support</a></li>
          </ul>

          <div className="flex items-center gap-2">
            {[Twitter, Github, Linkedin, Send].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-secondary/40 text-muted-foreground transition-all hover:border-primary/60 hover:text-foreground hover:shadow-[0_0_20px_-4px_var(--primary)]"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Nexus Exchange. All rights reserved.</span>
          <span>Crypto investments are volatile. Trade responsibly.</span>
        </div>
      </div>
    </footer>
  );
}
