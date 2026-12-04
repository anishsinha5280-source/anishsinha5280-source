import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Lock } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/profile';
import { SectionHeader } from './SectionHeader';

function ProjectVisualHeader({ project }: { project: ProjectItem }) {
  const prefersReducedMotion = useReducedMotion();

  if (project.visualType === 'risk-matrix') {
    return (
      <svg viewBox="0 0 360 92" className="h-24 w-full bg-[#070c16]" aria-hidden="true">
        <defs>
          <pattern id="grid-roi" width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M 18 0 L 0 0 0 18" fill="none" stroke="#162436" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="360" height="92" fill="url(#grid-roi)" />
        {/* Risk prioritization bars */}
        <rect x="24" y="20" width="160" height="8" rx="2" fill="#17273b" />
        <rect x="24" y="20" width="138" height="8" rx="2" fill="#c3f85c" />
        <rect x="24" y="38" width="160" height="8" rx="2" fill="#17273b" />
        <rect x="24" y="38" width="104" height="8" rx="2" fill="#5ce1e6" />
        <rect x="24" y="56" width="160" height="8" rx="2" fill="#17273b" />
        <rect x="24" y="56" width="64" height="8" rx="2" fill="#4f6c8f" />
        <text x="206" y="27" fill="#c3f85c" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          P0 CRITICAL TRIAGE
        </text>
        <text x="206" y="45" fill="#5ce1e6" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          P1 EXPOSURE VECTOR
        </text>
        <text x="206" y="63" fill="#8191ab" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          P2 DEFERRED QUEUE
        </text>
      </svg>
    );
  }

  if (project.visualType === 'qr-gate') {
    return (
      <svg viewBox="0 0 360 92" className="h-24 w-full bg-[#070c16]" aria-hidden="true">
        <rect width="360" height="92" fill="#070c16" />
        {/* Stylized QR finder blocks + JWT verification line */}
        <g transform="translate(26, 16)" stroke="#5ce1e6" strokeWidth="1.6" fill="none">
          <rect x="0" y="0" width="22" height="22" rx="2" />
          <rect x="6" y="6" width="10" height="10" fill="#5ce1e6" />
          <rect x="34" y="0" width="22" height="22" rx="2" />
          <rect x="40" y="6" width="10" height="10" fill="#c3f85c" stroke="none" />
          <rect x="0" y="34" width="22" height="22" rx="2" />
          <rect x="6" y="40" width="10" height="10" fill="#5ce1e6" />
          <rect x="34" y="34" width="10" height="10" fill="#233750" stroke="none" />
          <rect x="48" y="44" width="8" height="12" fill="#5ce1e6" stroke="none" />
        </g>
        <path
          d="M104 46 H222"
          stroke="#22364d"
          strokeWidth="1.5"
          className={prefersReducedMotion ? '' : 'animate-packet-flow'}
        />
        <rect x="128" y="34" width="66" height="24" rx="4" fill="#0d1727" stroke="#2c445f" />
        <text x="161" y="49" textAnchor="middle" fill="#c3f85c" fontSize="9" fontFamily="JetBrains Mono, monospace">
          JWT OK
        </text>
        <rect x="228" y="24" width="106" height="44" rx="6" fill="#0c1524" stroke="#5ce1e6" strokeOpacity="0.45" />
        <text x="281" y="43" textAnchor="middle" fill="#f0f4fc" fontSize="9" fontFamily="JetBrains Mono, monospace">
          GATE CHECK-IN
        </text>
        <text x="281" y="57" textAnchor="middle" fill="#5ce1e6" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          CAPACITY GUARDED
        </text>
      </svg>
    );
  }

  if (project.visualType === 'arena-radar') {
    return (
      <svg viewBox="0 0 360 92" className="h-24 w-full bg-[#070c16]" aria-hidden="true">
        <defs>
          <pattern id="grid-rift" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#18273a" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="360" height="92" fill="url(#grid-rift)" />
        {/* Arena ring & three enemy archetypes */}
        <circle cx="90" cy="46" r="32" fill="none" stroke="#263c54" strokeWidth="1.2" />
        <circle cx="90" cy="46" r="16" fill="none" stroke="#1e3145" strokeDasharray="3 3" />
        <circle cx="90" cy="46" r="4" fill="#c3f85c" />
        <polygon points="64,28 70,34 58,34" fill="#5ce1e6" />
        <rect x="112" y="28" width="7" height="7" fill="#c3f85c" transform="rotate(45 115.5 31.5)" />
        <circle cx="72" cy="64" r="3.5" fill="#5ce1e6" />
        <text x="150" y="38" fill="#c3f85c" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          WAVE SURVIVAL ARENA
        </text>
        <text x="150" y="55" fill="#8ea0bc" fontSize="9" fontFamily="JetBrains Mono, monospace">
          GODOT 4 + REACT CANVAS
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 92" className="h-24 w-full bg-[#070c16]" aria-hidden="true">
      <rect width="360" height="92" fill="#070c16" />
      <rect x="24" y="20" width="84" height="52" rx="5" fill="#0c1524" stroke="#2a405a" />
      <text x="66" y="42" textAnchor="middle" fill="#5ce1e6" fontSize="9" fontFamily="JetBrains Mono, monospace">
        FLEET_RES
      </text>
      <text x="66" y="56" textAnchor="middle" fill="#8191ab" fontSize="8" fontFamily="JetBrains Mono, monospace">
        STORED PROC
      </text>
      <path d="M108 46 H148" stroke="#5ce1e6" strokeWidth="1.4" className={prefersReducedMotion ? '' : 'animate-packet-flow'} />
      <rect x="148" y="20" width="84" height="52" rx="5" fill="#0c1524" stroke="#c3f85c" strokeOpacity="0.55" />
      <text x="190" y="42" textAnchor="middle" fill="#c3f85c" fontSize="9" fontFamily="JetBrains Mono, monospace">
        GRID_CAP
      </text>
      <text x="190" y="56" textAnchor="middle" fill="#8191ab" fontSize="8" fontFamily="JetBrains Mono, monospace">
        TRIGGER LOCK
      </text>
      <path d="M232 46 H270" stroke="#c3f85c" strokeWidth="1.4" className={prefersReducedMotion ? '' : 'animate-packet-flow'} />
      <rect x="270" y="26" width="66" height="40" rx="5" fill="#0c1524" stroke="#2a405a" />
      <text x="303" y="49" textAnchor="middle" fill="#f0f4fc" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
        DEPOT BAY
      </text>
    </svg>
  );
}

export function ProjectsSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="projects" className="relative z-10 border-b border-[#1c2b3e] py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          title="Selected builds"
          subtitle="Applied Engineering & Systems"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, idx) => {
            const isExpanded = expandedId === project.id;
            const accentColor = project.accent === 'lime' ? 'text-[#c3f85c]' : 'text-[#5ce1e6]';
            const borderHover =
              project.accent === 'lime'
                ? 'hover:border-[#c3f85c]/55'
                : 'hover:border-[#5ce1e6]/55';

            return (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`group flex flex-col overflow-hidden rounded-xl border border-[#243549] bg-[#0a1220] transition-all duration-200 hover:-translate-y-1 ${borderHover}`}
              >
                {/* Dedicated Vector Identity Header */}
                <div className="relative border-b border-[#1b293b]">
                  <ProjectVisualHeader project={project} />
                  <div className="absolute top-3 left-3 rounded border border-[#263950] bg-[#080d17]/90 px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#bdc9db]">
                    BUILD {project.index}
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#f0f4fc]">
                          {project.title}
                        </h3>
                        <p className={`mt-0.5 font-mono text-xs ${accentColor}`}>
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#bdc9db]">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-[#223347] bg-[#080e19] px-2.5 py-1 font-mono text-[11px] text-[#9fb1cb]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Expandable Details */}
                  <div className="mt-5 border-t border-[#192738] pt-4">
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <div className="mb-4 space-y-2 rounded-lg border border-[#1d2e42] bg-[#080d17] p-3.5 text-xs leading-relaxed text-[#bdc9db]">
                            <div>
                              <span className="font-mono text-[#c3f85c]">FOCUS: </span>
                              {project.details.focus}
                            </div>
                            <div>
                              <span className="font-mono text-[#5ce1e6]">ARCHITECTURE: </span>
                              {project.details.architectureNote}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider transition-colors ${accentColor} hover:underline`}
                        >
                          EXPLORE SOURCE
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8191ab]">
                          <Lock className="h-3.5 w-3.5" />
                          {project.repoNote}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : project.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1 rounded-md border border-[#223347] bg-[#0d1626] px-2.5 py-1.5 font-mono text-[11px] text-[#bdc9db] transition-colors hover:border-[#5ce1e6]/55 hover:text-[#f0f4fc]"
                      >
                        {isExpanded ? 'Hide details' : 'Details'}
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
