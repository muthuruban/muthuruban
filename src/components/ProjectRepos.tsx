import { motion } from "framer-motion";
import { BookMarked, CircleDot, GitFork, Github, PackageCheck } from "lucide-react";
import { portfolio } from "../data/portfolio";
import { cn } from "../lib/utils";

const statusClasses = {
  Building: "border-signalAmber/30 bg-signalAmber/10 text-signalAmber",
  Deployed: "border-neonGreen/30 bg-neonGreen/10 text-neonGreen",
  Prototype: "border-neonBlue/30 bg-neonBlue/10 text-neonBlue",
};

export function ProjectRepos() {
  return (
    <section id="projects" className="section-shell" aria-labelledby="projects-title">
      <div>
        <p className="section-kicker">{portfolio.sections.projects.kicker}</p>
        <h2 id="projects-title" className="section-title">
          {portfolio.sections.projects.title}
        </h2>
        <p className="section-copy">{portfolio.sections.projects.copy}</p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {portfolio.projects.map((project, index) => (
          <motion.article
            key={project.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.34, delay: index * 0.05 }}
            className="glass-panel flex flex-col p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-neonBlue/25 bg-neonBlue/10 text-neonBlue">
                  <Github className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="break-words text-lg font-bold text-softCyan">{project.name}</h3>
              </div>
              <span
                className={cn(
                  "shrink-0 rounded-md border px-2.5 py-1 text-xs font-bold",
                  statusClasses[project.status],
                )}
              >
                {project.status}
              </span>
            </div>

            <dl className="mt-5 grid gap-4 text-sm leading-6">
              <div>
                <dt className="mb-1 flex items-center gap-2 font-mono text-xs font-bold text-textStrong">
                  <CircleDot className="h-4 w-4 text-signalAmber" aria-hidden="true" />
                  problem
                </dt>
                <dd className="text-textMuted">{project.problem}</dd>
              </div>
              <div>
                <dt className="mb-1 flex items-center gap-2 font-mono text-xs font-bold text-textStrong">
                  <GitFork className="h-4 w-4 text-softCyan" aria-hidden="true" />
                  solution
                </dt>
                <dd className="text-textMuted">{project.solution}</dd>
              </div>
              <div>
                <dt className="mb-1 flex items-center gap-2 font-mono text-xs font-bold text-textStrong">
                  <PackageCheck className="h-4 w-4 text-neonGreen" aria-hidden="true" />
                  outcome
                </dt>
                <dd className="text-textMuted">{project.outcome}</dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-wrap gap-2 pt-2">
              {project.stack.map((technology) => (
                <span
                  key={technology}
                  className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-semibold text-textMuted"
                >
                  {technology}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
