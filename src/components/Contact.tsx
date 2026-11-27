import { motion } from 'framer-motion';
import { Mail, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons';
import { useInView } from '../hooks/useInView';
import { socialLinks } from '../data/personal';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  mail: Mail,
  github: GithubIcon,
  linkedin: LinkedinIcon,
};

export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.15 });

  return (
    <section id="contact" className="py-24 lg:py-32 border-t border-stone/50 dark:border-dark-border/60" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45 }}
          >
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-neutral dark:text-dark-muted mb-4 flex items-center justify-center gap-3">
              <span className="section-line" />
              Contact
            </p>

            <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl font-semibold text-charcoal dark:text-dark-text mb-6">
              Let&apos;s build something
              <br />
              meaningful.
            </h2>

            <p className="text-base sm:text-lg text-neutral dark:text-dark-muted mb-12 max-w-xl mx-auto leading-relaxed">
              Open to software engineering, applied AI, and machine learning
              roles. Reach out directly via email or connect on GitHub and LinkedIn.
            </p>
          </motion.div>

          {/* Direct Contact Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="grid sm:grid-cols-3 gap-4"
          >
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon] || Mail;
              const isExternal = !link.url.startsWith('mailto:');
              return (
                <a
                  key={link.label}
                  href={link.url}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="group flex items-center justify-between gap-3 px-5 py-4 bg-soft-white dark:bg-dark-surface rounded-xl border border-stone/60 dark:border-dark-border hover:border-forest/40 dark:hover:border-forest-light/40 transition-all duration-300 text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-forest/10 dark:bg-forest-light/15 flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-forest dark:text-forest-light" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-neutral dark:text-dark-muted uppercase tracking-wider">
                        {link.label}
                      </p>
                      <p className="text-sm font-medium text-charcoal dark:text-dark-text truncate">
                        {link.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-neutral dark:text-dark-muted group-hover:text-forest dark:group-hover:text-forest-light group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                  />
                </a>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
