import { Github, Linkedin, Mail, MapPin, Rocket } from "lucide-react";
import { motion } from "framer-motion";
import { portfolio } from "../data/portfolio";

export function Contact() {
  return (
    <section id="contact" className="section-shell" aria-labelledby="contact-title">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <p className="section-kicker">{portfolio.sections.contact.kicker}</p>
          <h2 id="contact-title" className="section-title">
            {portfolio.sections.contact.title}
          </h2>
          <p className="section-copy">{portfolio.sections.contact.copy}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${portfolio.email}`}
              className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-neonGreen px-4 py-2.5 text-sm font-bold text-obsidian transition hover:bg-[#55D46B]"
              aria-label={`Email ${portfolio.owner}`}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email
            </a>
            <a
              href={portfolio.socialLinks.linkedin.href}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-bold text-textStrong transition hover:border-softCyan/60 hover:bg-softCyan/10"
              aria-label={portfolio.socialLinks.linkedin.ariaLabel}
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href={portfolio.socialLinks.github.href}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-bold text-textStrong transition hover:border-softCyan/60 hover:bg-softCyan/10"
              aria-label={portfolio.socialLinks.github.ariaLabel}
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.36 }}
          className="command-panel overflow-hidden"
        >
          <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
            <span className="terminal-dot bg-[#ff5f56]" />
            <span className="terminal-dot bg-[#ffbd2e]" />
            <span className="terminal-dot bg-[#27c93f]" />
            <span className="ml-auto text-xs text-textMuted">final-deploy.json</span>
          </div>

          <div className="p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-3 rounded-lg border border-neonGreen/20 bg-neonGreen/10 p-4">
              <Rocket className="h-5 w-5 text-neonGreen" aria-hidden="true" />
              <span className="text-sm font-bold text-textStrong">collaboration target ready</span>
            </div>

            <div className="grid gap-3 text-sm">
              <div className="grid grid-cols-1 gap-1 rounded-md border border-white/10 bg-white/5 px-3 py-2.5 sm:grid-cols-[88px_1fr] sm:gap-3">
                <span className="text-textMuted">email</span>
                <a className="min-w-0 break-all text-neonGreen hover:text-softCyan" href={`mailto:${portfolio.email}`}>
                  {portfolio.email}
                </a>
              </div>
              <div className="grid grid-cols-1 gap-1 rounded-md border border-white/10 bg-white/5 px-3 py-2.5 sm:grid-cols-[88px_1fr] sm:gap-3">
                <span className="text-textMuted">location</span>
                <span className="flex min-w-0 items-center gap-2 text-textStrong">
                  <MapPin className="h-4 w-4 text-softCyan" aria-hidden="true" />
                  {portfolio.location}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-1 rounded-md border border-white/10 bg-white/5 px-3 py-2.5 sm:grid-cols-[88px_1fr] sm:gap-3">
                <span className="text-textMuted">linkedin</span>
                <a
                  className="min-w-0 break-all text-neonGreen hover:text-softCyan"
                  href={portfolio.socialLinks.linkedin.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={portfolio.socialLinks.linkedin.ariaLabel}
                >
                  linkedin.com/in/muthu-ruban-t
                </a>
              </div>
              <div className="grid grid-cols-1 gap-1 rounded-md border border-white/10 bg-white/5 px-3 py-2.5 sm:grid-cols-[88px_1fr] sm:gap-3">
                <span className="text-textMuted">github</span>
                <a
                  className="min-w-0 break-all text-neonGreen hover:text-softCyan"
                  href={portfolio.socialLinks.github.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={portfolio.socialLinks.github.ariaLabel}
                >
                  github.com/muthuruban
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
