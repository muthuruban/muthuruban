import { motion } from "framer-motion";
import { Award, ShieldCheck } from "lucide-react";
import { portfolio } from "../data/portfolio";

export function Certifications() {
  return (
    <section id="certifications" className="section-shell" aria-labelledby="certifications-title">
      <div>
        <p className="section-kicker">{portfolio.sections.certifications.kicker}</p>
        <h2 id="certifications-title" className="section-title">
          {portfolio.sections.certifications.title}
        </h2>
        <p className="section-copy">{portfolio.sections.certifications.copy}</p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {portfolio.certifications.map((certification, index) => (
          <motion.article
            key={certification.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.34, delay: index * 0.05 }}
            className="glass-panel p-5"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-neonGreen/25 bg-neonGreen/10 text-neonGreen">
                {index === 0 ? <ShieldCheck className="h-6 w-6" /> : <Award className="h-6 w-6" />}
              </span>
              <div>
                <p className="font-mono text-xs font-bold text-softCyan">{certification.year}</p>
                <h3 className="mt-2 text-lg font-bold text-textStrong">{certification.name}</h3>
                <p className="mt-1 text-sm font-semibold text-neonGreen">{certification.issuer}</p>
                <p className="mt-3 text-sm leading-6 text-textMuted">{certification.summary}</p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
