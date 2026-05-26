import { motion } from "framer-motion";
import { BriefcaseBusiness, CheckCircle2, Cpu, Landmark } from "lucide-react";
import { portfolio } from "../data/portfolio";

export function ExperienceEvidence() {
  return (
    <section className="section-shell pt-8" aria-labelledby="experience-title">
      <div>
        <p className="section-kicker">{portfolio.sections.experience.kicker}</p>
        <h2 id="experience-title" className="section-title">
          {portfolio.sections.experience.title}
        </h2>
        <p className="section-copy">{portfolio.sections.experience.copy}</p>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {portfolio.experience.map((item, index) => (
          <motion.article
            key={item.organization}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.36, delay: index * 0.05 }}
            className="glass-panel p-5"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-neonBlue/20 bg-neonBlue/10 text-neonBlue">
                {index === 0 ? (
                  <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Landmark className="h-5 w-5" aria-hidden="true" />
                )}
              </span>
              <div className="min-w-0">
                <p className="font-mono text-xs font-semibold text-neonGreen">{item.dates}</p>
                <h3 className="mt-2 text-xl font-bold text-textStrong">{item.organization}</h3>
                <p className="mt-1 text-sm font-semibold text-softCyan">{item.role}</p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-textMuted">{item.impact}</p>

            <div className="mt-5">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs font-bold text-textStrong">
                <CheckCircle2 className="h-4 w-4 text-neonGreen" aria-hidden="true" />
                delivery outcomes
              </div>
              <ul className="grid gap-2">
                {item.outcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-2 text-sm leading-6 text-textMuted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neonGreen" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs font-bold text-textStrong">
                <Cpu className="h-4 w-4 text-softCyan" aria-hidden="true" />
                technologies
              </div>
              <div className="flex flex-wrap gap-2">
                {item.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-semibold text-textMuted"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
