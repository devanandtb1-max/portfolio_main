import type { Project } from '../data/types';

interface Props {
  type: Project['previewType'];
}

export default function ProjectPreviewGraphic({ type }: Props) {
  return (
    <div
      className="relative w-full h-40 rounded-xl overflow-hidden bg-ivory dark:bg-dark-bg border border-stone/40 dark:border-dark-border mb-6 flex items-center justify-center"
      aria-hidden="true"
    >
      {/* Subtle editorial grid background */}
      <svg className="absolute inset-0 w-full h-full opacity-35 dark:opacity-20" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={`grid-${type}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-stone dark:text-dark-border" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${type})`} />
      </svg>

      {type === 'forecasting' && (
        <svg viewBox="0 0 280 120" className="relative w-4/5 h-28 text-forest dark:text-forest-light" fill="none">
          <rect x="28" y="72" width="16" height="32" rx="3" fill="currentColor" opacity="0.18" />
          <rect x="54" y="60" width="16" height="44" rx="3" fill="currentColor" opacity="0.25" />
          <rect x="80" y="66" width="16" height="38" rx="3" fill="currentColor" opacity="0.32" />
          <rect x="106" y="48" width="16" height="56" rx="3" fill="currentColor" opacity="0.45" />
          <rect x="132" y="54" width="16" height="50" rx="3" fill="currentColor" opacity="0.55" />
          <rect x="158" y="36" width="16" height="68" rx="3" fill="currentColor" opacity="0.72" />
          <rect x="184" y="28" width="16" height="76" rx="3" fill="currentColor" opacity="0.88" />
          <rect x="210" y="22" width="16" height="82" rx="3" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.7" />
          <rect x="236" y="18" width="16" height="86" rx="3" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.55" />
          <path
            d="M36 62 L62 49 L88 54 L114 37 L140 42 L166 26 L192 20"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M192 20 L218 14 L244 10"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
          <circle cx="192" cy="20" r="3.5" fill="currentColor" />
          <circle cx="166" cy="26" r="2.5" fill="currentColor" />
          <circle cx="114" cy="37" r="2.5" fill="currentColor" />
        </svg>
      )}

      {type === 'fir' && (
        <svg viewBox="0 0 280 120" className="relative w-4/5 h-28 text-forest dark:text-forest-light" fill="none">
          <rect x="76" y="14" width="84" height="94" rx="8" fill="currentColor" opacity="0.08" stroke="currentColor" strokeWidth="1.5" />
          <line x1="92" y1="34" x2="144" y2="34" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />
          <line x1="92" y1="48" x2="138" y2="48" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
          <line x1="92" y1="60" x2="144" y2="60" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
          <line x1="92" y1="72" x2="128" y2="72" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
          <rect x="92" y="84" width="38" height="10" rx="4" fill="currentColor" opacity="0.25" />
          <circle cx="168" cy="64" r="22" fill="var(--color-ivory)" className="dark:fill-dark-bg" stroke="currentColor" strokeWidth="2.2" />
          <path d="M158 64 H178 M168 54 V74" stroke="currentColor" strokeWidth="1.4" opacity="0.4" />
          <line x1="184" y1="80" x2="200" y2="96" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      )}

      {type === 'analytics' && (
        <svg viewBox="0 0 280 120" className="relative w-4/5 h-28 text-forest dark:text-forest-light" fill="none">
          <rect x="44" y="20" width="90" height="80" rx="8" fill="currentColor" opacity="0.08" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="89" cy="60" r="24" stroke="currentColor" strokeWidth="9" opacity="0.2" />
          <path d="M89 36 A24 24 0 0 1 113 60" stroke="currentColor" strokeWidth="9" strokeLinecap="round" opacity="0.85" />
          <path d="M113 60 A24 24 0 0 1 78 81" stroke="currentColor" strokeWidth="9" strokeLinecap="round" opacity="0.45" />
          <rect x="150" y="20" width="88" height="36" rx="7" fill="currentColor" opacity="0.1" stroke="currentColor" strokeWidth="1.3" />
          <line x1="164" y1="34" x2="202" y2="34" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
          <line x1="164" y1="44" x2="220" y2="44" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.35" />
          <rect x="150" y="64" width="88" height="36" rx="7" fill="currentColor" opacity="0.1" stroke="currentColor" strokeWidth="1.3" />
          <rect x="164" y="80" width="10" height="12" rx="2" fill="currentColor" opacity="0.4" />
          <rect x="180" y="74" width="10" height="18" rx="2" fill="currentColor" opacity="0.65" />
          <rect x="196" y="70" width="10" height="22" rx="2" fill="currentColor" opacity="0.9" />
          <rect x="212" y="77" width="10" height="15" rx="2" fill="currentColor" opacity="0.55" />
        </svg>
      )}

      {type === 'health' && (
        <svg viewBox="0 0 280 120" className="relative w-4/5 h-28 text-forest dark:text-forest-light" fill="none">
          {/* Input nodes */}
          <circle cx="64" cy="32" r="7" fill="currentColor" opacity="0.35" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="64" cy="60" r="7" fill="currentColor" opacity="0.35" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="64" cy="88" r="7" fill="currentColor" opacity="0.35" stroke="currentColor" strokeWidth="1.5" />
          {/* Hidden layer */}
          <circle cx="140" cy="24" r="7" fill="currentColor" opacity="0.55" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="140" cy="48" r="7" fill="currentColor" opacity="0.55" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="140" cy="72" r="7" fill="currentColor" opacity="0.55" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="140" cy="96" r="7" fill="currentColor" opacity="0.55" stroke="currentColor" strokeWidth="1.5" />
          {/* Output node */}
          <circle cx="216" cy="60" r="11" fill="currentColor" opacity="0.85" />
          <path d="M210 60 H222 M216 54 V66" stroke="var(--color-ivory)" className="dark:stroke-dark-bg" strokeWidth="2" strokeLinecap="round" />
          {/* Connections */}
          {[32, 60, 88].map((y1) =>
            [24, 48, 72, 96].map((y2) => (
              <line key={`${y1}-${y2}`} x1="71" y1={y1} x2="133" y2={y2} stroke="currentColor" strokeWidth="1" opacity="0.25" />
            )),
          )}
          {[24, 48, 72, 96].map((y1) => (
            <line key={`o-${y1}`} x1="147" y1={y1} x2="205" y2="60" stroke="currentColor" strokeWidth="1.2" opacity="0.4" />
          ))}
        </svg>
      )}

      {type === 'nfc' && (
        <svg viewBox="0 0 280 120" className="relative w-4/5 h-28 text-forest dark:text-forest-light" fill="none">
          <rect x="64" y="22" width="124" height="76" rx="10" fill="currentColor" opacity="0.85" />
          <rect x="78" y="38" width="22" height="16" rx="3" fill="var(--color-ivory)" className="dark:fill-dark-bg" opacity="0.85" />
          <line x1="78" y1="74" x2="132" y2="74" stroke="var(--color-ivory)" className="dark:stroke-dark-bg" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
          <line x1="78" y1="83" x2="114" y2="83" stroke="var(--color-ivory)" className="dark:stroke-dark-bg" strokeWidth="1.5" strokeLinecap="round" opacity="0.45" />
          {/* Contactless arcs */}
          <path d="M158 50 A12 12 0 0 1 158 70" stroke="var(--color-ivory)" className="dark:stroke-dark-bg" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M165 44 A20 20 0 0 1 165 76" stroke="var(--color-ivory)" className="dark:stroke-dark-bg" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
          <path d="M172 38 A28 28 0 0 1 172 82" stroke="var(--color-ivory)" className="dark:stroke-dark-bg" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
          {/* Companion QR mini block */}
          <rect x="198" y="42" width="38" height="38" rx="6" fill="currentColor" opacity="0.12" stroke="currentColor" strokeWidth="1.5" />
          <rect x="206" y="50" width="8" height="8" rx="1" fill="currentColor" opacity="0.7" />
          <rect x="220" y="50" width="8" height="8" rx="1" fill="currentColor" opacity="0.7" />
          <rect x="206" y="64" width="8" height="8" rx="1" fill="currentColor" opacity="0.7" />
          <rect x="220" y="64" width="8" height="8" rx="1" fill="currentColor" opacity="0.35" />
        </svg>
      )}
    </div>
  );
}
