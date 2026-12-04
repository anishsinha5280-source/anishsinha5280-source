import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyHandle = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.githubUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="relative z-10 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          title="Connect & collaborate"
          subtitle="Verified Channels"
        />

        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.95fr]">
          <div className="rounded-xl border border-[#243549] bg-[#0a1220] p-6 sm:p-7">
            <div className="font-mono text-xs text-[#c3f85c]">{PROFILE.footerCommand}</div>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#f0f4fc]">
              {PROFILE.footerTagline}
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#bdc9db]">
              Open to conversations around cybersecurity, network architecture, database engineering,
              and reproducible AI security research.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#5ce1e6] px-4 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#080d17] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#7be8ec]"
              >
                <Linkedin className="h-4 w-4" />
                CONNECT ON LINKEDIN
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#2a3f57] bg-[#0d1626] px-4 py-2.5 font-mono text-xs font-medium tracking-wider text-[#f0f4fc] transition-colors hover:border-[#c3f85c] hover:text-[#c3f85c]"
              >
                <Github className="h-4 w-4" />
                GITHUB PROFILE
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Copy / Verification Panel */}
          <div className="flex flex-col justify-between rounded-xl border border-[#243549] bg-[#0a1220] p-6">
            <div>
              <div className="font-mono text-xs tracking-wider text-[#8191ab]">
                DIRECT IDENTIFIERS
              </div>

              <div className="mt-4 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between gap-2 rounded-lg border border-[#1d2d41] bg-[#080e19] px-3.5 py-2.5">
                  <div className="min-w-0">
                    <div className="text-[10px] text-[#8191ab]">GITHUB HANDLE</div>
                    <div className="truncate text-[#f0f4fc]">@{PROFILE.handle}</div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyHandle}
                    aria-label="Copy GitHub profile URL"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded border border-[#25364a] bg-[#0d1626] px-2.5 py-1 text-[11px] text-[#bdc9db] transition-colors hover:border-[#5ce1e6] hover:text-[#5ce1e6]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-[#c3f85c]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy URL
                      </>
                    )}
                  </button>
                </div>

                <div className="rounded-lg border border-[#1d2d41] bg-[#080e19] px-3.5 py-2.5">
                  <div className="text-[10px] text-[#8191ab]">AFFILIATION</div>
                  <div className="text-[#bdc9db]">
                    VIT · B.Tech CSE (Cybersecurity) · Whitehats Club
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#192738] pt-4 font-mono text-[11px] text-[#8191ab]">
              <span>ANISH SINHA</span>
              <a href="#top" className="text-[#5ce1e6] hover:underline">
                BACK TO TOP ↑
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
