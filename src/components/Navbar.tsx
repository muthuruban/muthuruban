import { Mail, Menu, X } from "lucide-react";
import { useState } from "react";
import { portfolio } from "../data/portfolio";
import { cn } from "../lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-obsidian/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="focus-ring rounded-md font-mono text-sm font-bold text-neonGreen"
          aria-label="Go to portfolio home"
          onClick={() => setIsOpen(false)}
        >
          {portfolio.logo}
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {portfolio.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring rounded-md text-sm font-medium text-textMuted transition hover:text-textStrong"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a
            href={`mailto:${portfolio.email}`}
            className="focus-ring inline-flex items-center gap-2 rounded-md border border-neonGreen/60 px-4 py-2 text-sm font-semibold text-neonGreen transition hover:bg-neonGreen hover:text-obsidian"
            aria-label={`Email ${portfolio.owner}`}
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Contact
          </a>
        </div>

        <button
          type="button"
          className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-textStrong md:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <div
        className={cn(
          "border-t border-white/10 bg-obsidian/95 px-5 py-4 backdrop-blur-xl md:hidden",
          isOpen ? "block" : "hidden",
        )}
      >
        <div className="mx-auto grid max-w-7xl gap-2">
          {portfolio.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring rounded-md px-3 py-3 text-sm font-semibold text-textMuted transition hover:bg-white/5 hover:text-textStrong"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={`mailto:${portfolio.email}`}
            className="focus-ring mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-neonGreen px-4 py-3 text-sm font-bold text-obsidian"
            aria-label={`Email ${portfolio.owner}`}
            onClick={() => setIsOpen(false)}
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}
