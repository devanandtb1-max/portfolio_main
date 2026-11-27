import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FlaskConical,
  AlertCircle,
  Lightbulb,
  Layers,
  Target,
  Wrench,
} from 'lucide-react';
import { GithubIcon } from '../components/icons';
import ArchitectureDiagram from '../components/ArchitectureDiagram';
import { projects, getProjectById } from '../data/projects';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export default function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const projectIndex = id ? projects.findIndex((p) => p.id === id) : -1;
  const project = id ? getProjectById(id) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
    if (project) {
      document.title = `${project.title} — Devanand T.B`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', project.description);
    }
  }, [id, project]);

  if (!project) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-6 pt-20">
        <div className="text-center max-w-md">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral dark:text-dark-muted mb-3">
            404 · Case Study Not Found
          </p>
          <h1 className="font-display text-4xl font-semibold text-charcoal dark:text-dark-text mb-4">
            Project Not Found
          </h1>
          <p className="text-neutral dark:text-dark-muted mb-8">
            The requested case study could not be located.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-forest hover:bg-forest-dark text-white rounded-full text-sm font-medium transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Portfolio
          </Link>
        </div>
      </div>
    );
  }

  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject =
    projectIndex >= 0 && projectIndex < projects.length - 1
      ? projects[projectIndex + 1]
      : null;

  const statusDotClass =
    project.status === 'completed'
      ? 'bg-emerald-600 dark:bg-emerald-400'
      : project.status === 'in-progress'
        ? 'bg-amber-500'
        : 'bg-sky-600 dark:bg-sky-400';

  return (
    <article className="min-h-screen pt-24 lg:pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Back link */}
        <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible">
          <button
            type="button"
            onClick={() => navigate('/#work')}
            className="group inline-flex items-center gap-2 text-sm text-neutral dark:text-dark-muted hover:text-charcoal dark:hover:text-dark-text transition-colors mb-12 cursor-pointer"
          >
            <ArrowLeft
              size={16}
              className="group-hover:-translate-x-1 transition-transform"
            />
            Back to Selected Work
          </button>
        </motion.div>

        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
          <div className="lg:col-span-7">
            <motion.p
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="font-mono text-xs tracking-[0.2em] uppercase text-neutral dark:text-dark-muted mb-3 flex items-center gap-3"
            >
              <span className="section-line" />
              Project {project.number} / {project.category}
            </motion.p>

            <motion.h1
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-charcoal dark:text-dark-text mb-6 leading-[1.08]"
            >
              {project.title}
            </motion.h1>

            <motion.p
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-lg text-neutral dark:text-dark-muted leading-relaxed mb-8 max-w-2xl"
            >
              {project.description}
            </motion.p>

            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap gap-4"
            >
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-forest hover:bg-forest-dark text-white rounded-full text-sm font-medium transition-all"
              >
                <GithubIcon size={16} />
                View Source on GitHub
                <ArrowUpRight
                  size={14}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 px-6 py-3 border border-charcoal/80 dark:border-dark-border text-charcoal dark:text-dark-text rounded-full text-sm font-medium hover:bg-charcoal hover:text-ivory dark:hover:bg-dark-text dark:hover:text-dark-bg transition-all"
                >
                  Live Deployment
                  <ArrowUpRight size={14} />
                </a>
              )}
            </motion.div>
          </div>

          {/* Info sidebar */}
          <motion.aside
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="lg:col-span-5"
            aria-label="Project metadata"
          >
            <div className="bg-soft-white dark:bg-dark-surface rounded-2xl border border-stone/60 dark:border-dark-border p-7 lg:p-8 space-y-5">
              <div>
                <p className="font-mono text-[11px] tracking-wider uppercase text-neutral dark:text-dark-muted mb-1">
                  Role
                </p>
                <p className="text-sm font-medium text-charcoal dark:text-dark-text">
                  {project.role}
                </p>
              </div>

              <div>
                <p className="font-mono text-[11px] tracking-wider uppercase text-neutral dark:text-dark-muted mb-1">
                  Implementation Status
                </p>
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full shrink-0 ${statusDotClass}`} />
                  <p className="text-sm font-medium text-charcoal dark:text-dark-text">
                    {project.statusLabel}
                  </p>
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] tracking-wider uppercase text-neutral dark:text-dark-muted mb-2">
                  Technologies Verified in Repo
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-mono bg-ivory dark:bg-dark-bg text-charcoal/85 dark:text-dark-muted rounded border border-stone/50 dark:border-dark-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-stone/40 dark:border-dark-border">
                <p className="font-mono text-[11px] tracking-wider uppercase text-neutral dark:text-dark-muted mb-1">
                  Repository
                </p>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-forest dark:text-forest-light hover:underline break-all"
                >
                  {project.repoUrl.replace('https://github.com/', '')}
                </a>
              </div>
            </div>
          </motion.aside>
        </div>

        {/* Overview & Problem Statement */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <section className="bg-soft-white dark:bg-dark-surface rounded-2xl border border-stone/60 dark:border-dark-border p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-forest/10 dark:bg-forest-light/15 flex items-center justify-center">
                <Target size={18} className="text-forest dark:text-forest-light" />
              </div>
              <h2 className="font-display text-2xl font-semibold text-charcoal dark:text-dark-text">
                Project Overview
              </h2>
            </div>
            <p className="text-neutral dark:text-dark-muted leading-relaxed">
              {project.overview}
            </p>
          </section>

          <section className="bg-soft-white dark:bg-dark-surface rounded-2xl border border-stone/60 dark:border-dark-border p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-forest/10 dark:bg-forest-light/15 flex items-center justify-center">
                <AlertCircle size={18} className="text-forest dark:text-forest-light" />
              </div>
              <h2 className="font-display text-2xl font-semibold text-charcoal dark:text-dark-text">
                Problem Statement
              </h2>
            </div>
            <p className="text-neutral dark:text-dark-muted leading-relaxed">
              {project.problemStatement}
            </p>
          </section>
        </div>

        {/* Implemented Solution */}
        <section className="bg-soft-white dark:bg-dark-surface rounded-2xl border border-stone/60 dark:border-dark-border p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-forest/10 dark:bg-forest-light/15 flex items-center justify-center">
              <Layers size={18} className="text-forest dark:text-forest-light" />
            </div>
            <h2 className="font-display text-2xl font-semibold text-charcoal dark:text-dark-text">
              Implemented Solution
            </h2>
          </div>
          <p className="text-neutral dark:text-dark-muted leading-relaxed">
            {project.solution}
          </p>
        </section>

        {/* Technical Architecture Diagram */}
        <ArchitectureDiagram
          summary={project.architecture.summary}
          nodes={project.architecture.nodes}
        />

        {/* Implemented vs Experimental Features */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <section className="bg-soft-white dark:bg-dark-surface rounded-2xl border border-stone/60 dark:border-dark-border p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-forest/10 dark:bg-forest-light/15 flex items-center justify-center">
                <CheckCircle2 size={18} className="text-forest dark:text-forest-light" />
              </div>
              <h2 className="font-display text-2xl font-semibold text-charcoal dark:text-dark-text">
                Implemented Features
              </h2>
            </div>
            <ul className="space-y-3">
              {project.implementedFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-neutral dark:text-dark-muted"
                >
                  <CheckCircle2
                    size={16}
                    className="mt-1 text-forest dark:text-forest-light shrink-0"
                  />
                  <span className="text-sm leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-soft-white dark:bg-dark-surface rounded-2xl border border-stone/60 dark:border-dark-border p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-forest/10 dark:bg-forest-light/15 flex items-center justify-center">
                <FlaskConical size={18} className="text-forest dark:text-forest-light" />
              </div>
              <h2 className="font-display text-2xl font-semibold text-charcoal dark:text-dark-text">
                Experimental &amp; Prototype Scope
              </h2>
            </div>
            <ul className="space-y-3">
              {project.experimentalFeatures.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-neutral dark:text-dark-muted"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-forest dark:bg-forest-light mt-2 shrink-0" />
                  <span className="text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Limitations & Future Improvements */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <section className="bg-soft-white dark:bg-dark-surface rounded-2xl border border-stone/60 dark:border-dark-border p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                <Wrench size={18} className="text-amber-700 dark:text-amber-400" />
              </div>
              <h2 className="font-display text-xl font-semibold text-charcoal dark:text-dark-text">
                Limitations
              </h2>
            </div>
            <ul className="space-y-3">
              {project.limitations.map((limitation) => (
                <li
                  key={limitation}
                  className="flex items-start gap-3 text-neutral dark:text-dark-muted"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600 dark:bg-amber-400 mt-2 shrink-0" />
                  <span className="text-sm leading-relaxed">{limitation}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-soft-white dark:bg-dark-surface rounded-2xl border border-stone/60 dark:border-dark-border p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-forest/10 dark:bg-forest-light/15 flex items-center justify-center">
                <Lightbulb size={18} className="text-forest dark:text-forest-light" />
              </div>
              <h2 className="font-display text-xl font-semibold text-charcoal dark:text-dark-text">
                Future Improvements
              </h2>
            </div>
            <ul className="space-y-3">
              {project.futureImprovements.map((improvement) => (
                <li
                  key={improvement}
                  className="flex items-start gap-3 text-neutral dark:text-dark-muted"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-forest dark:bg-forest-light mt-2 shrink-0" />
                  <span className="text-sm leading-relaxed">{improvement}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Sequential Project Navigation */}
        <nav
          aria-label="Case study pagination"
          className="pt-10 border-t border-stone/60 dark:border-dark-border flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
        >
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.id}`}
              className="group flex items-center gap-3 px-5 py-4 rounded-xl bg-soft-white dark:bg-dark-surface border border-stone/60 dark:border-dark-border hover:border-forest/40 dark:hover:border-forest-light/40 transition-all"
            >
              <ArrowLeft
                size={16}
                className="text-neutral dark:text-dark-muted group-hover:-translate-x-1 transition-transform"
              />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-neutral dark:text-dark-muted">
                  Previous · {prevProject.number}
                </p>
                <p className="text-sm font-medium text-charcoal dark:text-dark-text">
                  {prevProject.title}
                </p>
              </div>
            </Link>
          ) : (
            <Link
              to="/#work"
              className="group inline-flex items-center gap-2 text-sm text-neutral dark:text-dark-muted hover:text-charcoal dark:hover:text-dark-text transition-colors"
            >
              <ArrowLeft
                size={16}
                className="group-hover:-translate-x-1 transition-transform"
              />
              All Projects
            </Link>
          )}

          {nextProject && (
            <Link
              to={`/projects/${nextProject.id}`}
              className="group flex items-center justify-end gap-3 px-5 py-4 rounded-xl bg-soft-white dark:bg-dark-surface border border-stone/60 dark:border-dark-border hover:border-forest/40 dark:hover:border-forest-light/40 transition-all text-right sm:ml-auto"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-neutral dark:text-dark-muted">
                  Next · {nextProject.number}
                </p>
                <p className="text-sm font-medium text-charcoal dark:text-dark-text">
                  {nextProject.title}
                </p>
              </div>
              <ArrowRight
                size={16}
                className="text-neutral dark:text-dark-muted group-hover:translate-x-1 transition-transform"
              />
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}
