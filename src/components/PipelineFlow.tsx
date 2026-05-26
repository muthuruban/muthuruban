import { AnimatePresence, motion } from "framer-motion";
import { Check, Circle, Clock3, GitBranch, LoaderCircle, Play, ServerCog } from "lucide-react";
import { KeyboardEvent, useState } from "react";
import { portfolio, type PipelineNode } from "../data/portfolio";
import { cn, statusLabel } from "../lib/utils";

const statusStyles = {
  completed: {
    node: "border-neonGreen/40 bg-neonGreen/10 text-neonGreen",
    badge: "border-neonGreen/30 bg-neonGreen/10 text-neonGreen",
    icon: Check,
  },
  running: {
    node: "border-signalAmber/50 bg-signalAmber/10 text-signalAmber",
    badge: "border-signalAmber/30 bg-signalAmber/10 text-signalAmber",
    icon: LoaderCircle,
  },
  queued: {
    node: "border-white/20 bg-white/5 text-textMuted",
    badge: "border-white/10 bg-white/5 text-textMuted",
    icon: Circle,
  },
};

function PipelineNodeButton({
  node,
  isActive,
  onToggle,
}: {
  node: PipelineNode;
  isActive: boolean;
  onToggle: () => void;
}) {
  const Icon = statusStyles[node.status].icon;
  const detailId = `pipeline-detail-${node.id}`;

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onToggle();
    }
  };

  return (
    <button
      type="button"
      className={cn(
        "focus-ring group min-h-28 w-64 shrink-0 rounded-lg border p-4 text-left transition hover:-translate-y-1 hover:border-softCyan/50 hover:bg-white/10",
        statusStyles[node.status].node,
        isActive && "border-softCyan/80 bg-softCyan/10 shadow-glow",
      )}
      aria-expanded={isActive}
      aria-controls={detailId}
      onClick={onToggle}
      onKeyDown={handleKeyDown}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-md border border-current/30 bg-obsidian/60">
          <Icon
            className={cn("h-4 w-4", node.status === "running" && "animate-spin")}
            aria-hidden="true"
          />
        </span>
        <span className="rounded-md border border-white/10 bg-obsidian/50 px-2 py-1 font-mono text-[11px] text-textMuted">
          {statusLabel(node.status)}
        </span>
      </div>
      <div className="mt-4">
        <p className="break-words font-mono text-sm font-bold text-textStrong">{node.nodeName}</p>
        <p className="mt-1 text-xs text-textMuted">{node.dateRange}</p>
      </div>
      <p className="mt-3 line-clamp-2 text-xs leading-5 text-textMuted">{node.outcome}</p>
    </button>
  );
}

export function PipelineFlow() {
  const [activeNodeId, setActiveNodeId] = useState("azure_devops");
  const activeNode =
    portfolio.pipelineNodes.find((node) => node.id === activeNodeId) ?? portfolio.pipelineNodes[0];

  return (
    <section id="experience" className="section-shell" aria-labelledby="pipeline-title">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="section-kicker">{portfolio.sections.pipeline.kicker}</p>
          <h2 id="pipeline-title" className="section-title">
            {portfolio.sections.pipeline.title}
          </h2>
          <p className="section-copy">{portfolio.sections.pipeline.copy}</p>
        </div>
        <div className="glass-panel flex w-full max-w-sm items-center gap-3 p-4 font-mono text-xs text-textMuted">
          <GitBranch className="h-4 w-4 text-neonGreen" aria-hidden="true" />
          <span className="min-w-0 truncate">career-path.yml on main</span>
          <span className="ml-auto rounded-md bg-neonGreen/10 px-2 py-1 text-neonGreen">passing</span>
        </div>
      </div>

      <div className="mt-8 overflow-hidden rounded-lg border border-white/10 bg-panelSoft/70 shadow-glow backdrop-blur-xl">
        <div className="flex flex-wrap items-center gap-4 border-b border-white/10 bg-white/[0.03] px-4 py-4 sm:px-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-neonBlue/10 text-neonBlue">
              <Play className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-sm font-bold text-textStrong">career_pipeline</p>
              <p className="mt-1 text-xs text-textMuted">triggered by secure-cloud-engineering profile</p>
            </div>
          </div>
          <div className="ml-auto flex flex-wrap gap-2 text-xs">
            <span className="rounded-md border border-neonGreen/25 bg-neonGreen/10 px-2.5 py-1 text-neonGreen">
              completed: 4
            </span>
            <span className="rounded-md border border-signalAmber/25 bg-signalAmber/10 px-2.5 py-1 text-signalAmber">
              running: 2
            </span>
            <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-textMuted">
              queued: 1
            </span>
          </div>
        </div>

        <div className="pipeline-scrollbar overflow-x-auto px-4 py-6 sm:px-5">
          <div className="flex min-w-max items-stretch">
            {portfolio.pipelineNodes.map((node, index) => (
              <div key={node.id} className="flex items-center">
                <PipelineNodeButton
                  node={node}
                  isActive={activeNode.id === node.id}
                  onToggle={() => setActiveNodeId(node.id)}
                />
                {index < portfolio.pipelineNodes.length - 1 && (
                  <div className="flex w-12 shrink-0 items-center justify-center sm:w-16" aria-hidden="true">
                    <span className="h-0.5 w-full bg-gradient-to-r from-neonGreen/50 via-softCyan/30 to-white/10" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 p-4 sm:p-5">
          <AnimatePresence mode="wait">
            <motion.article
              key={activeNode.id}
              id={`pipeline-detail-${activeNode.id}`}
              role="region"
              aria-label={`${activeNode.title} details`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="grid gap-5 rounded-lg border border-white/10 bg-github/80 p-4 md:grid-cols-[1fr_0.8fr]"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={cn(
                      "rounded-md border px-2.5 py-1 font-mono text-xs font-bold",
                      statusStyles[activeNode.status].badge,
                    )}
                  >
                    {statusLabel(activeNode.status)}
                  </span>
                  <span className="font-mono text-xs text-textMuted">{activeNode.dateRange}</span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-textStrong">{activeNode.title}</h3>
                <p className="mt-3 text-sm leading-7 text-textMuted">{activeNode.detail}</p>
                <p className="mt-4 rounded-md border border-neonBlue/20 bg-neonBlue/10 p-3 text-sm font-semibold leading-6 text-softCyan">
                  {activeNode.outcome}
                </p>
              </div>

              <div className="grid gap-4">
                <div>
                  <div className="mb-3 flex items-center gap-2 font-mono text-xs font-bold text-textStrong">
                    <Clock3 className="h-4 w-4 text-neonGreen" aria-hidden="true" />
                    checkpoints
                  </div>
                  <ul className="grid gap-2">
                    {activeNode.checkpoints.map((checkpoint) => (
                      <li key={checkpoint} className="flex gap-2 text-sm text-textMuted">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-neonGreen" aria-hidden="true" />
                        <span>{checkpoint}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="mb-3 flex items-center gap-2 font-mono text-xs font-bold text-textStrong">
                    <ServerCog className="h-4 w-4 text-softCyan" aria-hidden="true" />
                    stack
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeNode.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-semibold text-textMuted"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
