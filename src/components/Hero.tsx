import { Download, Github, Linkedin, Mail, RadioTower, ShieldCheck, Workflow } from "lucide-react";
import { motion } from "framer-motion";
import { portfolio } from "../data/portfolio";
import { cn } from "../lib/utils";

const buttonBase =
  "focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-bold transition";

export function Hero() {
  const resumeHref = `${import.meta.env.BASE_URL}${portfolio.resumeFile}`;

  const actions = [
    {
      label: "Contact",
      href: `mailto:${portfolio.email}`,
      icon: Mail,
      ariaLabel: `Email ${portfolio.owner}`,
      className: "bg-neonGreen text-obsidian shadow-greenGlow hover:bg-[#55D46B]",
    },
    {
      label: portfolio.socialLinks.linkedin.label,
      href: portfolio.socialLinks.linkedin.href,
      icon: Linkedin,
      ariaLabel: portfolio.socialLinks.linkedin.ariaLabel,
      external: true,
      className: "border border-white/10 bg-white/5 text-textStrong hover:border-softCyan/60 hover:bg-softCyan/10",
    },
    {
      label: portfolio.socialLinks.github.label,
      href: portfolio.socialLinks.github.href,
      icon: Github,
      ariaLabel: portfolio.socialLinks.github.ariaLabel,
      external: true,
      className: "border border-white/10 bg-white/5 text-textStrong hover:border-softCyan/60 hover:bg-softCyan/10",
    },
    {
      label: "Download CV",
      href: resumeHref,
      icon: Download,
      ariaLabel: `Download ${portfolio.owner} CV`,
      download: true,
      className: "border border-neonBlue/50 bg-neonBlue/10 text-softCyan hover:bg-neonBlue/18",
    },
  ];

  return (
    <section id="hero" className="section-shell flex min-h-screen items-center pt-28">
      <div className="grid w-full items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="max-w-4xl"
        >
          <p className="section-kicker">{portfolio.sections.hero.kicker}</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-tight text-textStrong sm:text-5xl lg:text-6xl">
            {portfolio.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-textMuted sm:text-lg">
            {portfolio.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {actions.map((action) => {
              const Icon = action.icon;
              return (
                <a
                  key={action.label}
                  href={action.href}
                  className={cn(buttonBase, action.className)}
                  aria-label={action.ariaLabel}
                  target={action.external ? "_blank" : undefined}
                  rel={action.external ? "noreferrer" : undefined}
                  download={action.download ? true : undefined}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {action.label}
                </a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.55 }}
          className="command-panel overflow-hidden"
          aria-label="Deployment status panel"
        >
          <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
            <span className="terminal-dot bg-[#ff5f56]" />
            <span className="terminal-dot bg-[#ffbd2e]" />
            <span className="terminal-dot bg-[#27c93f]" />
            <span className="ml-auto text-xs text-textMuted">{portfolio.sections.hero.statusTitle}</span>
          </div>

          <div className="space-y-5 p-5 sm:p-6">
            <div className="rounded-lg border border-neonBlue/20 bg-neonBlue/5 p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-neonGreen/10 text-neonGreen">
                  <Workflow className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-textStrong">{portfolio.sections.hero.statusSubtitle}</p>
                  <p className="mt-1 text-xs text-textMuted">status: production-ready profile build</p>
                </div>
              </div>
            </div>

            <div className="grid gap-3 text-sm">
              {[
                ["owner", portfolio.owner],
                ["role", portfolio.role],
                ["focus", "Azure + DevOps + IaC + Security"],
                ["location", portfolio.location],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="grid grid-cols-[88px_1fr] gap-3 rounded-md border border-white/10 bg-white/[0.03] px-3 py-2.5"
                >
                  <span className="text-textMuted">{label}</span>
                  <span className="break-words text-textStrong">{value}</span>
                </div>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-neonGreen/20 bg-neonGreen/10 p-4">
                <ShieldCheck className="h-5 w-5 text-neonGreen" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold text-textStrong">security-aware delivery</p>
                <p className="mt-1 text-xs leading-5 text-textMuted">Cybersecurity study applied to cloud build practice.</p>
              </div>
              <div className="rounded-lg border border-softCyan/20 bg-softCyan/10 p-4">
                <RadioTower className="h-5 w-5 text-softCyan" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold text-textStrong">automation-first platforming</p>
                <p className="mt-1 text-xs leading-5 text-textMuted">CI/CD, IaC, APIs, and controlled releases.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
