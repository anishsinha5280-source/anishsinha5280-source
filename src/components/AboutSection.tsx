import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Shield, Terminal, Cpu, Users } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  const [viewMode, setViewMode] = useState<'dossier' | 'json'>('dossier');
  const prefersReducedMotion = useReducedMotion();

  const jsonPayload = JSON.stringify(
    {
      name: 'Anish Sinha',
      institution: 'VIT',
      degree: 'Computer Science and Engineering',
      year: 'Second Year',
      specialization: 'Cybersecurity',
      community: PROFILE.about.community,
      interests: PROFILE.about.interests,
      exploring: PROFILE.about.exploring,
      approach: PROFILE.about.approach,
    },
    null,
    2
  );

  return (
    <section id="about" className="relative z-10 border-b border-[#1c2b3e] py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          title="The person behind the terminal"
          subtitle="Identity & Focus"
        />

        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.85fr]">
          {/* Left Terminal / Dossier Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="overflow-hidden rounded-xl border border-[#243549] bg-[#0a1220]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1b293b] bg-[#0d1626] px-5 py-3">
              <div className="flex items-center gap-2 font-mono text-xs text-[#8ea0bc]">
                <Terminal className="h-3.5 w-3.5 text-[#c3f85c]" />
                <span>profile://identity.sys</span>
              </div>

              <div
                role="tablist"
                aria-label="Profile display format"
                className="inline-flex rounded-lg border border-[#223246] bg-[#080e1a] p-0.5 font-mono text-[11px]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'dossier'}
                  onClick={() => setViewMode('dossier')}
                  className={`rounded-md px-2.5 py-1 transition-colors ${
                    viewMode === 'dossier'
                      ? 'bg-[#132136] text-[#5ce1e6]'
                      : 'text-[#8191ab] hover:text-[#f0f4fc]'
                  }`}
                >
                  PROFILE
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'json'}
                  onClick={() => setViewMode('json')}
                  className={`rounded-md px-2.5 py-1 transition-colors ${
                    viewMode === 'json'
                      ? 'bg-[#132136] text-[#c3f85c]'
                      : 'text-[#8191ab] hover:text-[#f0f4fc]'
                  }`}
                >
                  JSON
                </button>
              </div>
            </div>

            {viewMode === 'dossier' ? (
              <div className="space-y-6 p-6 sm:p-7">
                <p className="text-base leading-relaxed text-[#d7e1ef] sm:text-[17px]">
                  {PROFILE.about.bio}
                </p>

                <div className="grid gap-4 border-t border-[#192738] pt-5 sm:grid-cols-2">
                  <div className="rounded-lg border border-[#1d2c3f] bg-[#080e1a] p-4">
                    <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-[#5ce1e6]">
                      <Users className="h-3.5 w-3.5" />
                      COMMUNITY
                    </div>
                    <p className="mt-2 text-sm font-medium text-[#f0f4fc]">
                      {PROFILE.about.community}
                    </p>
                  </div>

                  <div className="rounded-lg border border-[#1d2c3f] bg-[#080e1a] p-4">
                    <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-[#c3f85c]">
                      <Cpu className="h-3.5 w-3.5" />
                      METHODOLOGY
                    </div>
                    <p className="mt-2 text-sm font-medium text-[#f0f4fc]">
                      {PROFILE.about.approach}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <pre className="overflow-x-auto p-6 font-mono text-xs leading-relaxed text-[#bdc9db] sm:text-[13px]">
                <code>{jsonPayload}</code>
              </pre>
            )}
          </motion.div>

          {/* Right Interests & Exploration Panel */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col justify-between gap-5 rounded-xl border border-[#243549] bg-[#0a1220] p-6"
          >
            <div>
              <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-[#8191ab]">
                <Shield className="h-4 w-4 text-[#5ce1e6]" />
                <span>CORE INTERESTS</span>
              </div>

              <ul className="mt-4 space-y-2.5">
                {PROFILE.about.interests.map((interest, idx) => (
                  <li
                    key={interest}
                    className="flex items-center justify-between rounded-lg border border-[#1c2b3e] bg-[#080e19] px-3.5 py-2.5 text-sm text-[#e6edf7] transition-colors hover:border-[#2e4764]"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#c3f85c]" />
                      {interest}
                    </span>
                    <span className="font-mono text-[11px] text-[#6d809c]">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-[#203449] bg-[#0c1626] p-4">
              <div className="font-mono text-[11px] tracking-wider text-[#c3f85c]">
                CURRENTLY EXPLORING
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#bdc9db]">
                {PROFILE.about.exploring}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
