import { motion } from 'framer-motion';
import {
  Terminal,
  Sparkles,
  Brain,
  Server,
  Database,
  BarChart3,
  Settings,
  Globe,
} from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { expertise } from '../data/expertise';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  terminal: Terminal,
  sparkles: Sparkles,
  brain: Brain,
  server: Server,
  database: Database,
  'bar-chart-3': BarChart3,
  settings: Settings,
  globe: Globe,
};

export default function Expertise() {
  const { ref, inView } = useInView({ threshold: 0.08 });

  return (
    <section
      id="expertise"
      className="py-24 lg:py-32 bg-soft-white dark:bg-dark-surface border-t border-stone/50 dark:border-dark-border/60"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-neutral dark:text-dark-muted mb-4 flex items-center gap-3">
              <span className="section-line" />
              Technical Expertise
            </p>
            <h2 className="font-display text-4xl lg:text-5xl font-semibold text-charcoal dark:text-dark-text">
              Expertise
            </h2>
          </div>

          <p className="text-sm text-neutral dark:text-dark-muted max-w-sm">
            Technologies and tools verified directly across my public repositories.
          </p>
        </motion.div>

        {/* 8-Category Editorial Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {expertise.map((category, index) => {
            const Icon = iconMap[category.icon] || Brain;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="bg-ivory dark:bg-dark-bg rounded-2xl border border-stone/60 dark:border-dark-border p-6 lg:p-7 hover:border-forest/30 dark:hover:border-forest-light/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-forest/10 dark:bg-forest-light/15 flex items-center justify-center mb-5">
                    <Icon size={20} className="text-forest dark:text-forest-light" />
                  </div>

                  <h3 className="font-display text-xl font-semibold text-charcoal dark:text-dark-text mb-2">
                    {category.title}
                  </h3>

                  <p className="text-sm text-neutral dark:text-dark-muted mb-5 leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-stone/40 dark:border-dark-border/60">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs font-mono text-charcoal/85 dark:text-dark-muted bg-soft-white dark:bg-dark-surface rounded border border-stone/50 dark:border-dark-border"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
