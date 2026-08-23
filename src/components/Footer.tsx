import { portfolio } from "../data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-textMuted sm:px-6 lg:px-8">
      <div className="mb-4 flex flex-wrap items-center justify-center gap-5">
        <a
          href={portfolio.socialLinks.linkedin.href}
          target="_blank"
          rel="noreferrer"
          className="focus-ring rounded-md transition hover:text-neonGreen"
          aria-label={portfolio.socialLinks.linkedin.ariaLabel}
        >
          LinkedIn
        </a>
        <a
          href={portfolio.socialLinks.github.href}
          target="_blank"
          rel="noreferrer"
          className="focus-ring rounded-md transition hover:text-neonGreen"
          aria-label={portfolio.socialLinks.github.ariaLabel}
        >
          GitHub
        </a>
        <a
          href={`mailto:${portfolio.email}`}
          className="focus-ring rounded-md transition hover:text-neonGreen"
          aria-label={`Email ${portfolio.owner}`}
        >
          Email
        </a>
      </div>
      <p>
        &copy; 2026 {portfolio.owner}. Built as a React mission-control portfolio.
      </p>
    </footer>
  );
}
