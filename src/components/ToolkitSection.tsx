import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TOOLKIT_CATEGORIES } from '../data/profile';
import { SectionHeader } from './SectionHeader';

function TechGlyph({ iconKey }: { iconKey: string }) {
  const common = 'h-5 w-5 transition-transform duration-200 group-hover:scale-110';
  switch (iconKey) {
    case 'c':
    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.7">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" />
          <path d="M14.5 9.5a4 4 0 1 0 0 5" />
          {iconKey === 'cpp' && <path d="M16 12h3m-1.5-1.5v3" />}
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M12 3c-3 0-4 1.3-4 3v2h5v1.5H6.5C4.5 9.5 3 10.8 3 13s1.5 3.5 3.5 3.5H8v-2c0-1.7 1.3-3 3-3h4c1.7 0 3-1.3 3-3V6c0-1.7-1.3-3-3-3h-3Z" />
          <path d="M12 21c3 0 4-1.3 4-3v-2h-5v-1.5h6.5c2 0 3.5-1.3 3.5-3.5S19.5 7.5 17.5 7.5H16v2c0 1.7-1.3 3-3 3H9c-1.7 0-3 1.3-3 3V18c0 1.7 1.3 3 3 3h3Z" />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M6 12h10v3a5 5 0 0 1-10 0v-3Z" />
          <path d="M16 13h2a2 2 0 0 1 0 4h-2" />
          <path d="M9 7c0-1.5 1.5-2 1.5-3.5M13 7c0-1.5 1.5-2 1.5-3.5" strokeLinecap="round" />
        </svg>
      );
    case 'sql':
    case 'mssql':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.7">
          <ellipse cx="12" cy="6" rx="7.5" ry="3" />
          <path d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" />
          <path d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" />
        </svg>
      );
    case 'js':
    case 'ts':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.7">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 10h4M10 10v6" strokeLinecap="round" />
          <path d="M14.5 15.5c.6.5 1.4.6 2 .3.7-.3.9-1.2.3-1.8-.5-.5-1.5-.7-2-1.3-.5-.6-.3-1.6.5-1.9.7-.3 1.4-.1 1.9.3" strokeLinecap="round" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'linux':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.7">
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M7.5 10l2.5 2-2.5 2M12 14h4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'wireshark':
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M3 16h3.5c1-6 4.5-10.5 9.5-11.5-1.5 4.2-.8 8 1.5 11.5H21" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 19h16" strokeLinecap="round" />
        </svg>
      );
    case 'git':
    default:
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="7" cy="6" r="2.2" />
          <circle cx="7" cy="18" r="2.2" />
          <circle cx="17" cy="12" r="2.2" />
          <path d="M7 8.2v7.6M9.2 6.8C12.5 7.5 14.5 9.2 15.2 10.6" strokeLinecap="round" />
        </svg>
      );
  }
}

export function ToolkitSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const prefersReducedMotion = useReducedMotion();

  const visibleCategories =
    selectedCategory === 'all'
      ? TOOLKIT_CATEGORIES
      : TOOLKIT_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="toolkit" className="relative z-10 border-b border-[#1c2b3e] py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          title="The toolkit"
          subtitle="Languages, Systems & Security"
        />

        {/* Interactive Category Filter */}
        <div
          role="tablist"
          aria-label="Filter toolkit categories"
          className="mb-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`rounded-lg border px-3.5 py-2 font-mono text-xs tracking-wider transition-colors ${
              selectedCategory === 'all'
                ? 'border-[#c3f85c] bg-[#111e30] text-[#c3f85c]'
                : 'border-[#233449] bg-[#0a1220] text-[#8ea0bc] hover:border-[#395373] hover:text-[#f0f4fc]'
            }`}
          >
            ALL (12)
          </button>
          {TOOLKIT_CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category.id)}
                className={`rounded-lg border px-3.5 py-2 font-mono text-xs tracking-wider transition-colors ${
                  active
                    ? 'border-[#5ce1e6] bg-[#111e30] text-[#5ce1e6]'
                    : 'border-[#233449] bg-[#0a1220] text-[#8ea0bc] hover:border-[#395373] hover:text-[#f0f4fc]'
                }`}
              >
                {category.label.toUpperCase()} ({category.items.length})
              </button>
            );
          })}
        </div>

        {/* Category Panels */}
        <div className="space-y-8">
          {visibleCategories.map((category) => (
            <motion.div
              key={category.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35 }}
              className="rounded-xl border border-[#223246] bg-[#0a111f]/90 p-5 sm:p-6"
            >
              <div className="mb-5 flex flex-col gap-1 border-b border-[#192738] pb-4 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="font-display text-lg font-semibold text-[#f0f4fc]">
                  {category.label}
                </h3>
                <p className="text-xs text-[#8ea0bc] sm:text-sm">{category.description}</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="group relative flex items-start gap-3.5 rounded-lg border border-[#1d2d41] bg-[#080e19] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5ce1e6]/55 hover:bg-[#0d1626]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#23364c] bg-[#0d1627] text-[#5ce1e6] transition-colors group-hover:border-[#c3f85c]/50 group-hover:text-[#c3f85c]">
                      <TechGlyph iconKey={item.iconKey} />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-sm font-semibold text-[#f0f4fc]">
                        {item.name}
                      </div>
                      <div className="mt-1 text-xs leading-snug text-[#8ea0bc]">{item.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
