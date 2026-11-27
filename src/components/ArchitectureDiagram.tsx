import { ArrowRight, ArrowDown, Cpu } from 'lucide-react';
import type { ArchitectureNode } from '../data/types';

interface ArchitectureDiagramProps {
  summary: string;
  nodes: ArchitectureNode[];
}

export default function ArchitectureDiagram({ summary, nodes }: ArchitectureDiagramProps) {
  return (
    <section
      aria-labelledby="architecture-heading"
      className="bg-soft-white dark:bg-dark-surface rounded-2xl border border-stone/60 dark:border-dark-border p-8 lg:p-10 mb-8"
    >
      <div className="flex items-start justify-between gap-4 flex-wrap mb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-forest/10 dark:bg-forest-light/15 flex items-center justify-center">
              <Cpu size={18} className="text-forest dark:text-forest-light" />
            </div>
            <h2
              id="architecture-heading"
              className="font-display text-2xl font-semibold text-charcoal dark:text-dark-text"
            >
              Technical Architecture
            </h2>
          </div>
          <p className="text-sm text-neutral dark:text-dark-muted max-w-2xl leading-relaxed">
            {summary}
          </p>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-widest px-3 py-1 rounded-full bg-ivory dark:bg-dark-bg border border-stone/60 dark:border-dark-border text-neutral dark:text-dark-muted">
          Source-Verified Pipeline
        </span>
      </div>

      {/* Horizontal editorial architecture pipeline */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        {nodes.map((node, index) => (
          <div key={node.stage} className="relative flex flex-col">
            <div className="flex-1 bg-ivory dark:bg-dark-bg rounded-xl border border-stone/60 dark:border-dark-border p-5 flex flex-col justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-forest dark:text-forest-light mb-2">
                  {node.stage}
                </p>
                <h3 className="font-display text-lg font-semibold text-charcoal dark:text-dark-text mb-2">
                  {node.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral dark:text-dark-muted leading-relaxed">
                  {node.detail}
                </p>
              </div>
              {node.tech && (
                <p className="mt-4 pt-3 border-t border-stone/50 dark:border-dark-border font-mono text-[11px] text-neutral dark:text-dark-muted">
                  {node.tech}
                </p>
              )}
            </div>

            {index < nodes.length - 1 && (
              <>
                {/* Desktop connector arrow */}
                <div
                  className="hidden lg:flex items-center justify-center absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-soft-white dark:bg-dark-surface border border-stone/60 dark:border-dark-border text-forest dark:text-forest-light"
                  aria-hidden="true"
                >
                  <ArrowRight size={12} />
                </div>
                {/* Mobile connector arrow */}
                <div className="flex md:hidden justify-center py-2 text-forest dark:text-forest-light" aria-hidden="true">
                  <ArrowDown size={14} />
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
