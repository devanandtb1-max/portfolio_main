import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { projects } from '../data/projects';
import ProjectPreviewGraphic from './ProjectPreviewGraphic';

export default function SelectedWork() {
  const { ref, inView } = useInView({ threshold: 0.08 });

  return (
    <section id="work" className="py-24 lg:py-32 border-t border-stone/50 dark:border-dark-border/60" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45 }}
          >
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-neutral dark:text-dark-muted mb-4 flex items-center gap-3">
              <span className="section-line" />
              Selected Work
            </p>
            <h2 className="font-display text-4xl lg:text-5xl font-semibold text-charcoal dark:text-dark-text">
              Project Showcase
            </h2>
          </motion.div>

          <p className="text-sm text-neutral dark:text-dark-muted max-w-sm">
            Repository-verified engineering projects with technical architecture,
            implemented features, and honest scope notes.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => {
            const isFullWidthLast =
              projects.length % 2 === 1 && index === projects.length - 1;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                className={isFullWidthLast ? 'md:col-span-2' : ''}
              >
                <Link
                  to={`/projects/${project.id}`}
                  className={`group block h-full bg-soft-white dark:bg-dark-surface rounded-2xl border border-stone/60 dark:border-dark-border p-7 lg:p-9 hover:border-forest/40 dark:hover:border-forest-light/40 transition-all duration-300 hover:shadow-lg hover:shadow-forest/5 ${
                    isFullWidthLast
                      ? 'md:grid md:grid-cols-12 md:gap-8 md:items-center'
                      : ''
                  }`}
                >
                  <div className={isFullWidthLast ? 'md:col-span-5' : ''}>
                    <ProjectPreviewGraphic type={project.previewType} />
                  </div>

                  <div className={isFullWidthLast ? 'md:col-span-7' : ''}>
                    {/* Number, status badge, and arrow */}
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="font-mono text-xs text-neutral dark:text-dark-muted tracking-wider">
                          {project.number}
                        </span>
                        <span className="text-stone dark:text-dark-border">·</span>
                        <span className="font-mono text-xs tracking-wider uppercase text-forest dark:text-forest-light">
                          {project.category}
                        </span>
                        {project.status !== 'completed' && (
                          <span className="px-2.5 py-0.5 text-[11px] font-mono rounded-full bg-accent-warm dark:bg-dark-bg border border-stone/60 dark:border-dark-border text-neutral dark:text-dark-muted">
                            {project.status === 'proof-of-concept'
                              ? 'Proof of Concept'
                              : 'Early Prototype'}
                          </span>
                        )}
                      </div>

                      <ArrowUpRight
                        size={20}
                        className="text-neutral dark:text-dark-muted group-hover:text-forest dark:group-hover:text-forest-light group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                      />
                    </div>

                    {/* Title */}
                    <h3 className="font-display text-2xl lg:text-3xl font-semibold text-charcoal dark:text-dark-text mb-3 group-hover:text-forest dark:group-hover:text-forest-light transition-colors">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm sm:text-base text-neutral dark:text-dark-muted leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs font-mono bg-ivory dark:bg-dark-bg text-neutral dark:text-dark-muted rounded-md border border-stone/60 dark:border-dark-border"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
