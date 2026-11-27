import { motion } from 'framer-motion';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { GithubIcon } from './icons';
import { useInView } from '../hooks/useInView';
import { personalInfo } from '../data/personal';

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.15 });

  return (
    <section id="about" className="py-24 lg:py-32 border-t border-stone/50 dark:border-dark-border/60" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left — About Text */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45 }}
            >
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-neutral dark:text-dark-muted mb-4 flex items-center gap-3">
                <span className="section-line" />
                About
              </p>

              <h2 className="font-display text-4xl lg:text-5xl font-semibold text-charcoal dark:text-dark-text mb-8">
                About Devanand.
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="space-y-5"
            >
              {personalInfo.about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base sm:text-lg text-neutral dark:text-dark-muted leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2 px-7 py-3.5 bg-forest hover:bg-forest-dark text-white rounded-full text-sm font-medium transition-all duration-300"
              >
                View My Work
                <ArrowUpRight
                  size={16}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-charcoal/80 dark:border-dark-border text-charcoal dark:text-dark-text rounded-full text-sm font-medium hover:bg-charcoal hover:text-ivory dark:hover:bg-dark-text dark:hover:text-dark-bg transition-all duration-300"
              >
                <GithubIcon size={16} />
                View GitHub
              </a>
            </motion.div>
          </div>

          {/* Right — Education & Core Focus */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="bg-soft-white dark:bg-dark-surface rounded-2xl border border-stone/60 dark:border-dark-border p-8 lg:p-10">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-forest/10 dark:bg-forest-light/15 flex items-center justify-center">
                    <GraduationCap size={20} className="text-forest dark:text-forest-light" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-charcoal dark:text-dark-text">
                    Education
                  </h3>
                </div>
                <span className="font-mono text-xs text-neutral dark:text-dark-muted">
                  {personalInfo.education.period}
                </span>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-xs tracking-wider uppercase text-forest dark:text-forest-light">
                  {personalInfo.education.specialization}
                </p>
                <p className="text-lg font-medium text-charcoal dark:text-dark-text leading-snug">
                  {personalInfo.education.degree}
                </p>
                <p className="text-sm text-neutral dark:text-dark-muted">
                  {personalInfo.education.institution}
                </p>
              </div>

              <div className="mt-8 pt-8 border-t border-stone/50 dark:border-dark-border">
                <h4 className="font-mono text-xs tracking-wider uppercase text-neutral dark:text-dark-muted mb-4">
                  Core Focus
                </h4>
                <div className="flex flex-wrap gap-2">
                  {personalInfo.about.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1.5 text-xs font-mono bg-ivory dark:bg-dark-bg text-neutral dark:text-dark-muted rounded-md border border-stone/60 dark:border-dark-border"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
