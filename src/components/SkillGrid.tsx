import { motion } from "framer-motion";
import { Layers3 } from "lucide-react";
import { portfolio, type Skill } from "../data/portfolio";
import { TechIcon } from "./TechIcon";

function SkillBadge({ skill }: { skill: Skill }) {
  return (
    <span className="group inline-flex min-h-10 items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-textMuted transition hover:-translate-y-0.5 hover:border-softCyan/45 hover:bg-softCyan/10 hover:text-textStrong">
      <TechIcon
        name={skill.name}
        iconUrl={skill.iconUrl}
        fallback={skill.fallback}
        className={skill.invertIcon ? "invert" : undefined}
      />
      <span>{skill.name}</span>
    </span>
  );
}

export function SkillGrid() {
  return (
    <section id="skills" className="section-shell" aria-labelledby="skills-title">
      <div>
        <p className="section-kicker">{portfolio.sections.skills.kicker}</p>
        <h2 id="skills-title" className="section-title">
          {portfolio.sections.skills.title}
        </h2>
        <p className="section-copy">{portfolio.sections.skills.copy}</p>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {portfolio.skillGroups.map((group, index) => (
          <motion.article
            key={group.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.34, delay: index * 0.03 }}
            className="glass-panel p-5"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-softCyan/20 bg-softCyan/10 text-softCyan">
                <Layers3 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-textStrong">{group.title}</h3>
                <p className="mt-1 text-sm leading-6 text-textMuted">{group.summary}</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <SkillBadge key={skill.name} skill={skill} />
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
