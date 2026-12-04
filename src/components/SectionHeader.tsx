import { motion, useReducedMotion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle: string;
}

export function SectionHeader({ index, title, subtitle }: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mb-9"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold tracking-widest text-[#c3f85c]">
              {index}
            </span>
            <span className="h-[1px] w-7 bg-[#2a3f57]" aria-hidden="true" />
            <span className="font-mono text-[11px] tracking-widest text-[#8191ab] uppercase">
              {subtitle}
            </span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#f0f4fc] sm:text-3xl">
            {title}
          </h2>
        </div>

        {/* Circuit trace motif echoing original section-1..5 banners */}
        <svg
          viewBox="0 0 260 28"
          className="hidden h-7 w-64 shrink-0 sm:block"
          aria-hidden="true"
        >
          <path
            d="M0 22 H74 L92 8 H220"
            fill="none"
            stroke="#1f3146"
            strokeWidth="1.2"
          />
          <path
            d="M36 22 H120 L132 16 H252"
            fill="none"
            stroke="#243a52"
            strokeWidth="1"
          />
          {!prefersReducedMotion && (
            <path
              d="M0 22 H74 L92 8 H220"
              fill="none"
              stroke="#5ce1e6"
              strokeWidth="1.4"
              strokeOpacity="0.6"
              className="animate-packet-flow"
            />
          )}
          <circle cx="220" cy="8" r="2.8" fill="#5ce1e6" />
          <circle cx="252" cy="16" r="2.4" fill="#c3f85c" />
        </svg>
      </div>

      <div className="mt-4 h-[1px] w-full bg-gradient-to-r from-[#c3f85c]/65 via-[#25364a] to-transparent" />
    </motion.div>
  );
}
