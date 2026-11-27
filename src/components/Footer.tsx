import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons';
import { personalInfo } from '../data/personal';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-stone/60 dark:border-dark-border py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Wordmark */}
          <Link
            to="/"
            onClick={scrollToTop}
            className="font-display text-xl font-semibold text-charcoal dark:text-dark-text"
          >
            {personalInfo.wordmark}
          </Link>

          {/* Copyright */}
          <p className="text-xs text-neutral dark:text-dark-muted text-center">
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>

          {/* Right — socials + back to top */}
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-sm text-neutral dark:text-dark-muted hover:text-charcoal dark:hover:text-dark-text link-underline transition-colors"
            >
              {personalInfo.email}
            </a>

            <div className="flex items-center gap-2">
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-neutral dark:text-dark-muted hover:text-charcoal dark:hover:text-dark-text transition-colors"
                aria-label="LinkedIn profile"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-neutral dark:text-dark-muted hover:text-charcoal dark:hover:text-dark-text transition-colors"
                aria-label="GitHub profile"
              >
                <GithubIcon size={18} />
              </a>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded-full border border-stone/60 dark:border-dark-border text-neutral dark:text-dark-muted hover:text-charcoal dark:hover:text-dark-text hover:border-charcoal dark:hover:border-dark-text transition-all cursor-pointer"
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
