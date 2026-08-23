import { motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock3,
  FileText,
  Home,
  ListFilter,
  LoaderCircle,
  Maximize,
  Minus,
  MoreHorizontal,
  Plus,
  RotateCw,
  ServerCog,
} from "lucide-react";
import { KeyboardEvent, useMemo, useState } from "react";
import { portfolio, type PipelineNode, type PipelineStatus } from "../data/portfolio";
import { cn, statusLabel } from "../lib/utils";

const statusStyles: Record<
  PipelineStatus,
  {
    icon: typeof CheckCircle2;
    iconClass: string;
    cardClass: string;
    badgeClass: string;
  }
> = {
  completed: {
    icon: CheckCircle2,
    iconClass: "text-neonGreen",
    cardClass: "border-white/20 bg-panelSoft text-textStrong",
    badgeClass: "border-neonGreen/25 bg-neonGreen/10 text-neonGreen",
  },
  running: {
    icon: LoaderCircle,
    iconClass: "animate-spin text-signalAmber",
    cardClass: "border-signalAmber/40 bg-panelSoft text-textStrong",
    badgeClass: "border-signalAmber/25 bg-signalAmber/10 text-signalAmber",
  },
  queued: {
    icon: Circle,
    iconClass: "text-textMuted",
    cardClass: "border-white/20 bg-panelSoft text-textStrong",
    badgeClass: "border-white/10 bg-white/5 text-textMuted",
  },
};

const jobDurations: Record<string, string> = {
  build_foundation: "4 yr",
  cloud_delivery: "18 mo",
  azure_devops: "60%",
  infrastructure_security: "50%",
  cybersecurity_msc: "2026",
  safeplay: "now",
  next_release: "next",
};

const graphGroups = [
  ["build_foundation"],
  ["cloud_delivery", "azure_devops", "infrastructure_security"],
  ["cybersecurity_msc", "safeplay"],
  ["next_release"],
] as const;

function getShortTitle(node: PipelineNode) {
  const titles: Record<string, string> = {
    build_foundation: "01 Foundation / Computer Science",
    cloud_delivery: "02 Cloud Delivery / Fusion Practices",
    azure_devops: "03 Azure DevOps / Imperial College London",
    infrastructure_security: "04 Infrastructure Security / ICR",
    cybersecurity_msc: "05 Cybersecurity MSc / University of Surrey",
    safeplay: "06 SafePlay / Student Enterprise",
    next_release: "07 Next Role / Cloud + Platform + Security",
  };

  return titles[node.id] ?? node.title;
}

function WorkflowJob({
  node,
  isActive,
  onSelect,
}: {
  node: PipelineNode;
  isActive: boolean;
  onSelect: () => void;
}) {
  const styles = statusStyles[node.status];
  const Icon = styles.icon;
  const detailId = `pipeline-detail-${node.id}`;

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect();
    }
  };

  return (
    <button
      type="button"
      aria-expanded={isActive}
      aria-controls={detailId}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      className={cn(
        "focus-ring group relative flex h-12 w-full min-w-0 max-w-full items-center gap-2 overflow-hidden rounded-md border px-3 text-left text-sm font-semibold shadow-sm transition hover:border-softCyan/60 hover:bg-white/[0.08]",
        styles.cardClass,
        isActive && "border-softCyan/80 bg-softCyan/10 shadow-glow",
      )}
    >
      <Icon className={cn("h-4 w-4 shrink-0", styles.iconClass)} aria-hidden="true" />
      <span className="min-w-0 flex-1 truncate">{getShortTitle(node)}</span>
      <span className="shrink-0 font-mono text-xs font-medium text-textMuted">
        {jobDurations[node.id] ?? node.dateRange}
      </span>
    </button>
  );
}

function WorkflowCard({
  nodeIds,
  nodes,
  activeNodeId,
  onSelect,
  className,
}: {
  nodeIds: readonly string[];
  nodes: PipelineNode[];
  activeNodeId: string;
  onSelect: (id: string) => void;
  className?: string;
}) {
  const groupNodes = nodeIds
    .map((id) => nodes.find((node) => node.id === id))
    .filter((node): node is PipelineNode => Boolean(node));
  const isGroupedStage = groupNodes.length > 1;

  return (
    <div
      className={cn(
        "absolute w-[292px] p-3",
        isGroupedStage
          ? "overflow-hidden rounded-md border border-white/20 bg-panelSoft/95 shadow-glow"
          : "overflow-visible",
        className,
      )}
    >
      <span
        className={cn(
          "absolute h-3.5 w-3.5 rounded-full border-2 border-[#6e7681] bg-panelSoft",
          isGroupedStage ? "-left-[7px] top-[31px]" : "left-[5px] top-[29px]",
        )}
        aria-hidden="true"
      />
      <span
        className={cn(
          "absolute h-3.5 w-3.5 rounded-full border-2 border-[#6e7681] bg-panelSoft",
          isGroupedStage ? "-right-[7px] top-[31px]" : "right-[5px] top-[29px]",
        )}
        aria-hidden="true"
      />
      <div className="grid gap-3">
        {groupNodes.map((node) => (
          <WorkflowJob
            key={node.id}
            node={node}
            isActive={activeNodeId === node.id}
            onSelect={() => onSelect(node.id)}
          />
        ))}
      </div>
    </div>
  );
}

function SidebarJob({
  node,
  isActive,
  onSelect,
}: {
  node: PipelineNode;
  isActive: boolean;
  onSelect: () => void;
}) {
  const Icon = statusStyles[node.status].icon;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "focus-ring flex w-full items-start gap-3 rounded-md px-3 py-2.5 text-left text-sm transition hover:bg-white/5",
        isActive && "bg-white/[0.07] text-textStrong",
      )}
    >
      <Icon
        className={cn(
          "mt-0.5 h-4 w-4 shrink-0",
          statusStyles[node.status].iconClass,
        )}
        aria-hidden="true"
      />
      <span className="min-w-0 leading-6 text-textStrong">{getShortTitle(node)}</span>
      <ChevronDown className="ml-auto mt-1 h-4 w-4 shrink-0 text-textMuted" aria-hidden="true" />
    </button>
  );
}

export function PipelineFlow() {
  const [activeNodeId, setActiveNodeId] = useState("azure_devops");
  const activeNode =
    portfolio.pipelineNodes.find((node) => node.id === activeNodeId) ?? portfolio.pipelineNodes[0];

  const summary = useMemo(() => {
    const completed = portfolio.pipelineNodes.filter((node) => node.status === "completed").length;
    const running = portfolio.pipelineNodes.filter((node) => node.status === "running").length;
    const queued = portfolio.pipelineNodes.filter((node) => node.status === "queued").length;

    return { completed, running, queued };
  }, []);

  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-[96rem] px-5 py-16 sm:px-6 lg:px-8 lg:py-24"
      aria-labelledby="pipeline-title"
    >
      <div>
        <p className="section-kicker">{portfolio.sections.pipeline.kicker}</p>
        <h2 id="pipeline-title" className="section-title">
          {portfolio.sections.pipeline.title}
        </h2>
        <p className="section-copy">{portfolio.sections.pipeline.copy}</p>
      </div>

      <div className="mt-8 overflow-hidden rounded-lg border border-white/10 bg-github/90 shadow-glow">
        <div className="flex flex-wrap items-center gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-4 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <ArrowLeft className="h-4 w-4 shrink-0 text-textMuted" aria-hidden="true" />
            <div className="min-w-0">
              <p className="truncate text-sm text-textMuted">Muthu Control Plane Pipeline</p>
              <div className="mt-1 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-neonGreen" aria-hidden="true" />
                <h3 className="truncate text-lg font-bold text-textStrong">
                  Secure cloud engineering release #12
                </h3>
              </div>
            </div>
          </div>
          <button
            type="button"
            className="focus-ring ml-auto hidden rounded-md border border-white/15 bg-white/5 px-3 py-2 text-sm font-bold text-textStrong transition hover:bg-white/10 sm:inline-flex"
          >
            <RotateCw className="mr-2 h-4 w-4" aria-hidden="true" />
            Re-run all jobs
          </button>
          <button
            type="button"
            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-white/5 text-textMuted transition hover:text-textStrong"
            aria-label="More workflow actions"
          >
            <MoreHorizontal className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid gap-0 lg:grid-cols-[18rem_1fr]">
          <aside className="border-b border-white/10 bg-panelSoft/45 p-4 lg:border-b-0 lg:border-r">
            <div className="flex items-center gap-3 rounded-md border-l-4 border-neonBlue bg-white/[0.08] px-3 py-2 text-sm font-bold text-textStrong">
              <Home className="h-4 w-4 text-textMuted" aria-hidden="true" />
              Summary
            </div>

            <div className="mt-4 flex items-center justify-between text-sm text-textMuted">
              <span>All jobs</span>
              <button
                type="button"
                className="focus-ring inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-white/5"
                aria-label="Filter workflow jobs"
              >
                <ListFilter className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 grid gap-1 border-t border-white/10 pt-3">
              {portfolio.pipelineNodes.map((node) => (
                <SidebarJob
                  key={node.id}
                  node={node}
                  isActive={activeNode.id === node.id}
                  onSelect={() => setActiveNodeId(node.id)}
                />
              ))}
            </div>

            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="px-3 font-mono text-xs font-bold text-textMuted">Run details</p>
              <div className="mt-3 grid gap-1">
                <div className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-textMuted">
                  <Clock3 className="h-4 w-4" aria-hidden="true" />
                  Usage
                </div>
                <div className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-textMuted">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Workflow file
                </div>
              </div>
            </div>
          </aside>

          <div className="min-w-0 p-4 sm:p-5">
            <div className="grid gap-5 rounded-md border border-white/15 bg-github/90 p-4 sm:grid-cols-4 sm:p-5">
              <div>
                <p className="font-mono text-xs text-textMuted">Triggered via</p>
                <p className="mt-2 text-sm font-bold text-textStrong">portfolio release</p>
              </div>
              <div>
                <p className="font-mono text-xs text-textMuted">Status</p>
                <p className="mt-2 font-bold text-textStrong">Passing</p>
              </div>
              <div>
                <p className="font-mono text-xs text-textMuted">Career span</p>
                <p className="mt-2 font-bold text-textStrong">2020 - Present</p>
              </div>
              <div>
                <p className="font-mono text-xs text-textMuted">Artifacts</p>
                <a className="mt-2 inline-flex font-bold text-softCyan underline" href="#artifacts">
                  {portfolio.artifacts.length}
                </a>
              </div>
            </div>

            <div className="mt-4 rounded-md border border-white/15 bg-[#010409]">
              <div className="border-b border-white/10 px-4 py-4">
                <p className="font-mono text-sm font-bold text-textStrong">career.yml</p>
                <p className="mt-1 font-mono text-xs text-softCyan">on: career_progression</p>
              </div>

              <div className="pipeline-scrollbar overflow-x-auto">
                <div className="relative h-[470px] min-w-[1050px]">
                  <svg
                    className="absolute left-0 top-0 h-full w-full"
                    width="1050"
                    height="470"
                    viewBox="0 0 1050 470"
                    aria-hidden="true"
                    fill="none"
                  >
                    <path
                      d="M 304 128 H 354"
                      className="stroke-[#6e7681]"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 304 128 C 336 128 342 145 342 169 V 293 C 342 310 354 317 380 317"
                      className="stroke-[#30363d]"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 646 83 H 684 C 708 83 720 98 720 123 V 132 H 744"
                      className="stroke-[#6e7681]"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 646 317 H 684 C 708 317 720 294 720 270 V 132 H 744"
                      className="stroke-[#30363d]"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>

                  <WorkflowCard
                    nodeIds={graphGroups[0]}
                    nodes={portfolio.pipelineNodes}
                    activeNodeId={activeNode.id}
                    onSelect={setActiveNodeId}
                    className="left-6 top-[92px]"
                  />
                  <WorkflowCard
                    nodeIds={graphGroups[1]}
                    nodes={portfolio.pipelineNodes}
                    activeNodeId={activeNode.id}
                    onSelect={setActiveNodeId}
                    className="left-[354px] top-[52px]"
                  />
                  <WorkflowCard
                    nodeIds={graphGroups[2]}
                    nodes={portfolio.pipelineNodes}
                    activeNodeId={activeNode.id}
                    onSelect={setActiveNodeId}
                    className="left-[354px] top-[286px]"
                  />
                  <WorkflowCard
                    nodeIds={graphGroups[3]}
                    nodes={portfolio.pipelineNodes}
                    activeNodeId={activeNode.id}
                    onSelect={setActiveNodeId}
                    className="left-[732px] top-[96px]"
                  />

                  <div className="absolute bottom-5 right-5 flex items-center gap-2">
                    <button
                      type="button"
                      className="focus-ring inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/10 bg-white/10 text-textMuted"
                      aria-label="Fit workflow graph"
                    >
                      <Maximize className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <div className="inline-flex overflow-hidden rounded-md border border-white/10 bg-white/10">
                      <button
                        type="button"
                        className="focus-ring inline-flex h-8 w-9 items-center justify-center text-textMuted"
                        aria-label="Zoom out workflow graph"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        className="focus-ring inline-flex h-8 w-9 items-center justify-center border-l border-white/10 text-textMuted"
                        aria-label="Zoom in workflow graph"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <motion.article
              key={activeNode.id}
              id={`pipeline-detail-${activeNode.id}`}
              role="region"
              aria-label={`${activeNode.title} summary`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
              className="mt-4 overflow-hidden rounded-md border border-white/15 bg-panelSoft/80"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
                <h3 className="font-bold text-textStrong">{getShortTitle(activeNode)} summary</h3>
                <MoreHorizontal className="h-5 w-5 text-textMuted" aria-hidden="true" />
              </div>

              <div className="grid gap-5 p-5 lg:grid-cols-[1fr_0.75fr]">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={cn(
                        "rounded-md border px-2.5 py-1 font-mono text-xs font-bold",
                        statusStyles[activeNode.status].badgeClass,
                      )}
                    >
                      {statusLabel(activeNode.status)}
                    </span>
                    <span className="font-mono text-xs text-textMuted">{activeNode.dateRange}</span>
                  </div>
                  <h4 className="mt-4 text-2xl font-extrabold text-textStrong">{activeNode.title}</h4>
                  <p className="mt-3 text-sm leading-7 text-textMuted">{activeNode.detail}</p>
                  <p className="mt-4 rounded-md border border-neonBlue/20 bg-neonBlue/10 p-3 text-sm font-semibold leading-6 text-softCyan">
                    {activeNode.outcome}
                  </p>
                </div>

                <div className="grid gap-5">
                  <div>
                    <div className="mb-3 flex items-center gap-2 font-mono text-xs font-bold text-textStrong">
                      <Check className="h-4 w-4 text-neonGreen" aria-hidden="true" />
                      checkpoints
                    </div>
                    <ul className="grid gap-2">
                      {activeNode.checkpoints.map((checkpoint) => (
                        <li key={checkpoint} className="flex gap-2 text-sm text-textMuted">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-neonGreen" aria-hidden="true" />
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
              </div>
            </motion.article>

            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="rounded-md border border-neonGreen/25 bg-neonGreen/10 px-2.5 py-1 text-neonGreen">
                completed: {summary.completed}
              </span>
              <span className="rounded-md border border-signalAmber/25 bg-signalAmber/10 px-2.5 py-1 text-signalAmber">
                running: {summary.running}
              </span>
              <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-textMuted">
                queued: {summary.queued}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
