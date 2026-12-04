import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, FlaskConical } from 'lucide-react';
import { RESEARCH_AREAS } from '../data/profile';
import { SectionHeader } from './SectionHeader';

interface TopologyNode {
  id: string;
  label: string;
  x: number;
  y: number;
}

const TOPOLOGY_NODES: TopologyNode[] = [
  { id: 'gateway', label: 'CORE GATEWAY', x: 180, y: 42 },
  { id: 'vlan-labs', label: 'VLAN: LABS', x: 74, y: 112 },
  { id: 'vlan-faculty', label: 'VLAN: FACULTY', x: 286, y: 112 },
  { id: 'policy-acl', label: 'CONTEXT ACL', x: 180, y: 146 },
  { id: 'wireshark', label: 'WIRESHARK', x: 74, y: 198 },
  { id: 'sandbox', label: 'ISOLATED LAB', x: 420, y: 48 },
  { id: 'llm-eval', label: 'LLM AGENT', x: 540, y: 108 },
  { id: 'web-lab', label: 'WEB / NET EVAL', x: 420, y: 168 },
  { id: 'osint-ingest', label: 'PUBLIC OSINT', x: 145, y: 268 },
  { id: 'privacy-guard', label: 'PRIVACY SCOPE', x: 330, y: 268 },
  { id: 'legal-framework', label: 'LEGAL & ETHICS', x: 515, y: 268 },
];

const TOPOLOGY_EDGES: { from: string; to: string; labId: string }[] = [
  { from: 'gateway', to: 'vlan-labs', labId: 'adaptive-network' },
  { from: 'gateway', to: 'vlan-faculty', labId: 'adaptive-network' },
  { from: 'vlan-labs', to: 'policy-acl', labId: 'adaptive-network' },
  { from: 'vlan-faculty', to: 'policy-acl', labId: 'adaptive-network' },
  { from: 'vlan-labs', to: 'wireshark', labId: 'adaptive-network' },
  { from: 'sandbox', to: 'llm-eval', labId: 'ai-sec-eval' },
  { from: 'llm-eval', to: 'web-lab', labId: 'ai-sec-eval' },
  { from: 'web-lab', to: 'policy-acl', labId: 'ai-sec-eval' },
  { from: 'osint-ingest', to: 'privacy-guard', labId: 'ai-osint-privacy' },
  { from: 'privacy-guard', to: 'legal-framework', labId: 'ai-osint-privacy' },
];

export function ResearchLabSection() {
  const [activeLabId, setActiveLabId] = useState<string>(RESEARCH_AREAS[0].id);
  const prefersReducedMotion = useReducedMotion();

  const activeLab = RESEARCH_AREAS.find((r) => r.id === activeLabId) ?? RESEARCH_AREAS[0];
  const nodeMap = new Map(TOPOLOGY_NODES.map((n) => [n.id, n]));

  return (
    <section id="research-lab" className="relative z-10 border-b border-[#1c2b3e] py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          title="Inside the lab"
          subtitle="Controlled Experiments & Research"
        />

        <p className="mb-7 max-w-2xl text-sm leading-relaxed text-[#bdc9db] sm:text-base">
          Learning through controlled experiments, practical builds, and research. Select a workstream
          to inspect its topology links and scope.
        </p>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr]">
          {/* Experimental Research Topology Canvas */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between rounded-xl border border-[#243549] bg-[#09101d] p-5"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#192738] pb-3 font-mono text-xs">
              <span className="flex items-center gap-2 text-[#5ce1e6]">
                <FlaskConical className="h-3.5 w-3.5" />
                TOPOLOGY // {activeLab.code}
              </span>
              <span className="text-[#8191ab]">{activeLab.status}</span>
            </div>

            <svg
              viewBox="0 0 640 310"
              className="h-auto w-full select-none"
              role="img"
              aria-label="Interactive research lab topology diagram highlighting active research links"
            >
              <defs>
                <pattern id="lab-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#152234" strokeWidth="0.8" />
                </pattern>
              </defs>
              <rect width="640" height="310" rx="8" fill="#070c16" />
              <rect width="640" height="310" rx="8" fill="url(#lab-grid)" />

              {/* Connections */}
              {TOPOLOGY_EDGES.map((edge, i) => {
                const a = nodeMap.get(edge.from);
                const b = nodeMap.get(edge.to);
                if (!a || !b) return null;
                const isActive = edge.labId === activeLab.id;
                return (
                  <g key={`${edge.from}-${edge.to}-${i}`}>
                    <line
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={isActive ? '#5ce1e6' : '#1e3045'}
                      strokeOpacity={isActive ? 0.45 : 0.7}
                      strokeWidth={isActive ? 1.8 : 1}
                    />
                    {isActive && !prefersReducedMotion && (
                      <line
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke="#c3f85c"
                        strokeWidth="1.8"
                        className="animate-packet-flow"
                      />
                    )}
                  </g>
                );
              })}

              {/* Nodes */}
              {TOPOLOGY_NODES.map((node) => {
                const isHighlighted = activeLab.nodeIds.includes(node.id);
                return (
                  <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                    <rect
                      x="-54"
                      y="-15"
                      width="108"
                      height="30"
                      rx="6"
                      fill={isHighlighted ? '#101d31' : '#0a1220'}
                      stroke={isHighlighted ? '#c3f85c' : '#243549'}
                      strokeWidth={isHighlighted ? 1.4 : 1}
                    />
                    <circle
                      cx="-42"
                      cy="0"
                      r="3"
                      fill={isHighlighted ? '#5ce1e6' : '#415670'}
                    />
                    <text
                      x="5"
                      y="3.5"
                      textAnchor="middle"
                      fill={isHighlighted ? '#f0f4fc' : '#7385a1'}
                      fontSize="8.8"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#192738] pt-3 font-mono text-[11px] text-[#8191ab]">
              <span>ACTIVE PATHS: {activeLab.nodeIds.length} NODES</span>
              <span className="text-[#c3f85c]">CONTROLLED ENVIRONMENT</span>
            </div>
          </motion.div>

          {/* Expandable Research Cards */}
          <div className="space-y-3.5">
            {RESEARCH_AREAS.map((area) => {
              const isOpen = area.id === activeLabId;
              return (
                <div
                  key={area.id}
                  className={`overflow-hidden rounded-xl border transition-colors ${
                    isOpen
                      ? 'border-[#5ce1e6]/60 bg-[#0d1727]'
                      : 'border-[#223347] bg-[#0a111f] hover:border-[#344d6b]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveLabId(area.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                        <span className="text-[#c3f85c]">{area.code}</span>
                        <span className="text-[#4a627f]">/</span>
                        <span className="text-[#5ce1e6]">{area.status}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-base font-semibold text-[#f0f4fc] sm:text-lg">
                        {area.title}
                      </h3>
                    </div>

                    <ChevronDown
                      className={`mt-1 h-4 w-4 shrink-0 text-[#8ea0bc] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#5ce1e6]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#1b2b3e] px-5 pt-3.5 pb-5">
                          <p className="text-sm leading-relaxed text-[#bdc9db]">{area.summary}</p>
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {area.topics.map((topic) => (
                              <span
                                key={topic}
                                className="rounded border border-[#24374e] bg-[#080e19] px-2.5 py-1 font-mono text-[11px] text-[#a5b7d0]"
                              >
                                {topic}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
