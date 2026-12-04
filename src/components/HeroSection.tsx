import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Github, Linkedin, Terminal as TerminalIcon } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { RadarScope } from './RadarScope';
import { useEffect } from 'react';

interface TerminalLine {
  kind: 'cmd' | 'out' | 'accent';
  text: string;
}

const INITIAL_SCRIPT: { cmd: string; output: string } = {
  cmd: 'cat ./ethos.txt',
  output: 'Build. Test. Understand. Improve.',
};

const QUICK_COMMANDS = ['whoami', 'toolkit', 'projects', 'lab', 'help'] as const;

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [typedCmd, setTypedCmd] = useState(prefersReducedMotion ? INITIAL_SCRIPT.cmd : '');
  const [bootComplete, setBootComplete] = useState(Boolean(prefersReducedMotion));
  const [history, setHistory] = useState<TerminalLine[]>([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedCmd(INITIAL_SCRIPT.cmd);
      setBootComplete(true);
      return;
    }

    let idx = 0;
    const startDelay = window.setTimeout(() => {
      const interval = window.setInterval(() => {
        idx += 1;
        setTypedCmd(INITIAL_SCRIPT.cmd.slice(0, idx));
        if (idx >= INITIAL_SCRIPT.cmd.length) {
          window.clearInterval(interval);
          window.setTimeout(() => setBootComplete(true), 220);
        }
      }, 42);
      return () => window.clearInterval(interval);
    }, 520);

    return () => window.clearTimeout(startDelay);
  }, [prefersReducedMotion]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    const next: TerminalLine[] = [{ kind: 'cmd', text: `$ ${raw.trim()}` }];

    if (cmd === 'help') {
      next.push({
        kind: 'out',
        text: 'commands: whoami | toolkit | projects | lab | activity | contact | clear',
      });
    } else if (cmd === 'whoami') {
      next.push({
        kind: 'accent',
        text: 'Anish Sinha — 2nd-year CSE @ VIT (Cybersecurity) · Junior Core, Whitehats Club',
      });
    } else if (cmd === 'toolkit') {
      next.push({
        kind: 'out',
        text: 'C, C++, Python, Java, SQL, JS/TS · React · Linux, Wireshark · SQL Server, Git',
      });
      document.getElementById('toolkit')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    } else if (cmd === 'projects' || cmd === 'builds') {
      next.push({
        kind: 'out',
        text: '01 Cyber-ROI · 02 CampusPass · 03 Neon Rift · 04 EV Charging Engine',
      });
      document.getElementById('projects')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    } else if (cmd === 'lab' || cmd === 'research') {
      next.push({
        kind: 'out',
        text: '3 active areas: Adaptive University Network · AI Security Eval · AI OSINT & Law',
      });
      document
        .getElementById('research-lab')
        ?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    } else if (cmd === 'activity') {
      next.push({ kind: 'out', text: 'Jumping to GitHub activity & repositories...' });
      document.getElementById('activity')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    } else if (cmd === 'contact') {
      next.push({ kind: 'out', text: 'Jumping to verified links...' });
      document.getElementById('contact')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    } else {
      next.push({
        kind: 'out',
        text: `command not found: ${cmd}. Try "help", "whoami", "projects", or "lab".`,
      });
    }

    setHistory((prev) => [...prev.slice(-4), ...next]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <section
      id="top"
      aria-label="Hero overview"
      className="relative z-10 border-b border-[#1c2b3e] pt-24 pb-14 sm:pt-28 sm:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Main OS Window Shell */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-2xl border border-[#25364a] bg-[#090f1b]/95 shadow-[0_32px_90px_-30px_rgba(0,0,0,0.9)]"
        >
          {/* Subtle top lime/cyan structural hairline */}
          <div
            aria-hidden="true"
            className="h-[2px] w-full bg-gradient-to-r from-[#c3f85c] via-[#5ce1e6]/70 to-transparent"
          />

          {/* OS Chrome Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1b293b] px-5 py-3.5 sm:px-7">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#5ce1e6]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#c3f85c]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#4b5d78]" />
              </div>
              <span className="font-mono text-xs tracking-wider text-[#8191ab]">
                {PROFILE.systemTitle}
              </span>
            </div>

            <div className="flex items-center gap-4 font-mono text-xs text-[#8191ab]">
              <span className="hidden items-center gap-1.5 sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-[#c3f85c]" />
                SESSION ACTIVE
              </span>
              <span className="text-[#5ce1e6]/90">PROFILE // 01</span>
            </div>
          </div>

          {/* Hero Two-Column Content */}
          <div className="grid items-center gap-8 px-5 py-8 sm:px-8 sm:py-11 lg:grid-cols-[1.28fr_0.92fr] lg:gap-10">
            {/* Left Identity + Interactive Terminal */}
            <div className="flex flex-col">
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.14 }}
                className="glitch-subtle font-mono text-xs font-semibold tracking-[0.18em] text-[#c3f85c] sm:text-sm"
              >
                {PROFILE.tagline}
              </motion.p>

              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.24 }}
                className="mt-3 font-display text-4xl font-bold tracking-tight text-[#f0f4fc] sm:text-6xl lg:text-[64px] lg:leading-[1.02]"
              >
                {PROFILE.name}
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.34 }}
                className="mt-3.5 font-mono text-xs tracking-wider text-[#bdc9db] sm:text-sm"
              >
                {PROFILE.roleLine}
              </motion.p>

              {/* Action links preserving original primary CTAs */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.42 }}
                className="mt-6 flex flex-wrap items-center gap-3"
              >
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#c3f85c] px-4 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#080d17] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#d1fb7d] active:translate-y-0"
                >
                  EXPLORE SELECTED BUILDS
                  <ArrowDownRight className="h-4 w-4" />
                </a>

                <a
                  href={PROFILE.githubReposUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#2a3d54] bg-[#0e1728] px-4 py-2.5 font-mono text-xs font-medium tracking-wider text-[#f0f4fc] transition-colors duration-150 hover:border-[#5ce1e6] hover:text-[#5ce1e6]"
                >
                  <Github className="h-4 w-4" />
                  GITHUB
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#2a3d54] bg-[#0e1728] px-4 py-2.5 font-mono text-xs font-medium tracking-wider text-[#f0f4fc] transition-colors duration-150 hover:border-[#5ce1e6] hover:text-[#5ce1e6]"
                >
                  <Linkedin className="h-4 w-4" />
                  LINKEDIN
                </a>
              </motion.div>

              {/* Interactive Terminal Box */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.5 }}
                className="mt-7 rounded-xl border border-[#243549] bg-[#070c16] p-4 font-mono text-xs sm:text-[13px]"
              >
                <div className="mb-2.5 flex items-center justify-between border-b border-[#182536] pb-2 text-[11px] text-[#8191ab]">
                  <span className="flex items-center gap-2">
                    <TerminalIcon className="h-3.5 w-3.5 text-[#5ce1e6]" />
                    anish@vit-sec:~
                  </span>
                  <span>interactive shell</span>
                </div>

                {/* Typed startup line */}
                <div className="space-y-1.5 leading-relaxed">
                  <div className="flex items-center gap-2">
                    <span className="text-[#c3f85c]">$</span>
                    <span className="text-[#bdc9db]">{typedCmd}</span>
                    {!bootComplete && (
                      <span
                        aria-hidden="true"
                        className="terminal-cursor inline-block h-3.5 w-2 bg-[#5ce1e6]"
                      />
                    )}
                  </div>

                  {bootComplete && (
                    <div className="text-[#5ce1e6]">
                      <span className="mr-2 text-[#c3f85c]">&gt;</span>
                      {INITIAL_SCRIPT.output}
                    </div>
                  )}

                  {history.map((line, i) => (
                    <div
                      key={i}
                      className={
                        line.kind === 'cmd'
                          ? 'text-[#8191ab]'
                          : line.kind === 'accent'
                            ? 'text-[#c3f85c]'
                            : 'text-[#bdc9db]'
                      }
                    >
                      {line.text}
                    </div>
                  ))}
                </div>

                {/* Live user command input */}
                {bootComplete && (
                  <form onSubmit={handleSubmit} className="mt-2.5 flex items-center gap-2">
                    <label htmlFor="hero-shell-input" className="sr-only">
                      Run terminal navigation command
                    </label>
                    <span className="text-[#c3f85c]">&gt;</span>
                    <input
                      id="hero-shell-input"
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder='type "help", "projects", or "lab"...'
                      autoComplete="off"
                      spellCheck={false}
                      className="w-full bg-transparent text-[#f0f4fc] placeholder-[#5a6b85] focus:outline-none"
                    />
                    {!input && (
                      <span
                        aria-hidden="true"
                        className="terminal-cursor inline-block h-3.5 w-2 shrink-0 bg-[#5ce1e6]"
                      />
                    )}
                  </form>
                )}

                {/* Quick command chips */}
                <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[#162233] pt-2.5">
                  <span className="mr-1 text-[10px] tracking-wider text-[#6e809b]">QUICK:</span>
                  {QUICK_COMMANDS.map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => runCommand(cmd)}
                      className="rounded border border-[#223246] bg-[#0d1626] px-2 py-0.5 text-[11px] text-[#9fb1cb] transition-colors hover:border-[#5ce1e6]/60 hover:text-[#5ce1e6]"
                    >
                      {cmd}
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Radar Scope */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <RadarScope />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
