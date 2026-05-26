import { Boxes, CloudCog, GraduationCap, TimerReset, Workflow } from "lucide-react";
import { motion } from "framer-motion";
import { portfolio } from "../data/portfolio";
import { cn } from "../lib/utils";

const metricIcons = [Workflow, TimerReset, CloudCog, Boxes, GraduationCap];

const toneClasses = {
  blue: "border-neonBlue/25 bg-neonBlue/10 text-neonBlue",
  green: "border-neonGreen/25 bg-neonGreen/10 text-neonGreen",
  cyan: "border-softCyan/25 bg-softCyan/10 text-softCyan",
  amber: "border-signalAmber/25 bg-signalAmber/10 text-signalAmber",
};

export function MissionControl() {
  return (
    <section className="section-shell pt-8" aria-labelledby="mission-title">
      <div>
        <p className="section-kicker">{portfolio.sections.mission.kicker}</p>
        <h2 id="mission-title" className="section-title">
          {portfolio.sections.mission.title}
        </h2>
        <p className="section-copy">{portfolio.sections.mission.copy}</p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {portfolio.metrics.map((metric, index) => {
          const Icon = metricIcons[index] ?? Workflow;

          return (
            <motion.article
              key={metric.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.36, delay: index * 0.04 }}
              className="glass-panel p-4"
            >
              <div
                className={cn(
                  "mb-5 flex h-10 w-10 items-center justify-center rounded-md border",
                  toneClasses[metric.tone],
                )}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="font-mono text-3xl font-bold text-textStrong">{metric.value}</div>
              <h3 className="mt-2 text-sm font-bold text-textStrong">{metric.label}</h3>
              <p className="mt-3 text-sm leading-6 text-textMuted">{metric.detail}</p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
