import { Download, Package, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { portfolio } from "../data/portfolio";

export function ArtifactDownloads() {
  return (
    <section id="artifacts" className="section-shell pt-8" aria-labelledby="artifacts-title">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.36 }}
        className="overflow-hidden rounded-lg border border-white/15 bg-github/90 shadow-glow"
      >
        <div className="border-b border-white/10 px-5 py-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 id="artifacts-title" className="text-lg font-bold text-textStrong">
                Resume
              </h2>
              <p className="mt-1 font-mono text-xs text-softCyan">Current profile document</p>
            </div>
            <div className="flex items-center gap-2 rounded-md border border-neonGreen/25 bg-neonGreen/10 px-3 py-2 text-sm font-semibold text-neonGreen">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Ready for download
            </div>
          </div>
        </div>

        <div className="pipeline-scrollbar overflow-x-auto">
          <table className="min-w-[760px] w-full text-left text-sm">
            <thead className="border-b border-white/10 text-textMuted">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Name
                </th>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Size
                </th>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Digest
                </th>
                <th scope="col" className="px-5 py-4 text-right font-semibold">
                  Download
                </th>
              </tr>
            </thead>
            <tbody>
              {portfolio.artifacts.map((artifact) => (
                <tr key={artifact.name} className="border-b border-white/10 last:border-b-0">
                  <td className="px-5 py-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <Package className="h-4 w-4 shrink-0 text-textMuted" aria-hidden="true" />
                      <div className="min-w-0">
                        <a
                          href={`${import.meta.env.BASE_URL}${artifact.fileName}`}
                          download
                          className="focus-ring rounded-sm font-bold text-textStrong transition hover:text-softCyan"
                          aria-label={`Download ${artifact.description}`}
                        >
                          {artifact.name}
                        </a>
                        <p className="mt-1 text-xs text-textMuted">{artifact.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 font-mono text-textStrong">{artifact.size}</td>
                  <td className="px-5 py-4">
                    <code className="block max-w-[360px] truncate font-mono text-xs font-semibold text-textStrong">
                      {artifact.digest}
                    </code>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <a
                      href={`${import.meta.env.BASE_URL}${artifact.fileName}`}
                      download
                      className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-md text-textMuted transition hover:bg-white/10 hover:text-softCyan"
                      aria-label={`Download ${artifact.description}`}
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </section>
  );
}
