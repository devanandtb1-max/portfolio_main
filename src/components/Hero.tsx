import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './icons';
import { personalInfo } from '../data/personal';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export default function Hero() {
  const [imgError, setImgError] = useState(false);
  const showPhoto = Boolean(personalInfo.profilePhotoUrl) && !imgError;

  return (
    <section className="min-h-[92vh] flex items-center pt-24 pb-16 lg:pt-28 lg:pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left — Content */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <motion.p
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase text-neutral dark:text-dark-muted mb-6 flex items-center gap-3"
            >
              <span className="section-line" />
              <span>{personalInfo.eyebrow}</span>
            </motion.p>

            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="font-display text-5xl sm:text-6xl lg:text-[4.5rem] xl:text-[5.25rem] font-semibold text-charcoal dark:text-dark-text leading-[1.03] mb-8"
            >
              Building intelligence
              <br />
              into everyday
              <br />
              solutions.
            </motion.h1>

            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-lg lg:text-xl text-neutral dark:text-dark-muted max-w-xl leading-relaxed mb-10"
            >
              {personalInfo.heroIntro}
            </motion.p>

            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2 px-7 py-3.5 bg-forest hover:bg-forest-dark text-white rounded-full text-sm font-medium transition-all duration-300"
              >
                Explore My Work
                <ArrowUpRight
                  size={16}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>

              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-7 py-3.5 border border-charcoal/80 dark:border-dark-border text-charcoal dark:text-dark-text rounded-full text-sm font-medium hover:bg-charcoal hover:text-ivory dark:hover:bg-dark-text dark:hover:text-dark-bg transition-all duration-300"
              >
                <GithubIcon size={16} />
                View GitHub
              </a>
            </motion.div>
          </div>

          {/* Right — Editorial Portrait Layout */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[21rem] sm:max-w-[23rem] lg:max-w-[25rem]">
              {/* Subtle dot grid */}
              <div
                className="absolute -top-6 -left-6 w-20 h-20 opacity-30 dark:opacity-20 pointer-events-none"
                aria-hidden="true"
              >
                <svg viewBox="0 0 100 100" fill="currentColor" className="text-forest dark:text-forest-light">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <circle
                      key={i}
                      cx={(i % 4) * 24 + 12}
                      cy={Math.floor(i / 4) * 24 + 12}
                      r="3"
                    />
                  ))}
                </svg>
              </div>

              {/* Subtle offset editorial accent block */}
              <div
                className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl bg-forest/15 dark:bg-forest-light/15"
                aria-hidden="true"
              />

              {/* Portrait frame */}
              <div className="relative aspect-[4/4.6] w-full rounded-2xl overflow-hidden bg-accent-warm dark:bg-dark-surface border border-stone/60 dark:border-dark-border">
                {showPhoto ? (
                  <img
                    src={personalInfo.profilePhotoUrl!}
                    alt={`Portrait of ${personalInfo.name}`}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-center"
                    loading="eager"
                  />
                ) : (
                  <div className="w-full h-full p-8 sm:p-10 flex flex-col justify-between bg-gradient-to-br from-soft-white via-accent-warm/70 to-stone/35 dark:from-dark-surface dark:via-dark-bg dark:to-dark-surface">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-forest dark:text-forest-light">
                        Editorial Profile
                      </span>
                      <span className="font-mono text-[11px] text-neutral dark:text-dark-muted">
                        {personalInfo.education.period}
                      </span>
                    </div>

                    <div className="my-auto py-8 text-center">
                      <div className="inline-flex items-center justify-center w-24 h-24 rounded-full border border-forest/25 dark:border-forest-light/30 bg-soft-white/80 dark:bg-dark-bg/70 mb-6">
                        <span className="font-display text-3xl font-semibold text-forest dark:text-forest-light tracking-tight">
                          DTB
                        </span>
                      </div>
                      <p className="font-display text-2xl font-semibold text-charcoal dark:text-dark-text mb-2">
                        {personalInfo.name}
                      </p>
                      <p className="text-sm text-neutral dark:text-dark-muted leading-relaxed">
                        {personalInfo.title}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-stone/60 dark:border-dark-border space-y-1">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-forest dark:text-forest-light">
                        AI &amp; Machine Learning
                      </p>
                      <p className="text-xs text-neutral dark:text-dark-muted">
                        {personalInfo.education.institution}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
