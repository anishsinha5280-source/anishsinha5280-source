import { useEffect, useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/profile';

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('about');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#223246] bg-[#080d17]/95 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'border-b border-[#172334] bg-[#080d17]/85'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 font-mono text-xs font-semibold tracking-wider text-[#f0f4fc]"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded border border-[#273a52] bg-[#0e1728] text-[10px] text-[#c3f85c] transition-colors group-hover:border-[#5ce1e6]">
            AS
          </span>
          <span className="hidden sm:inline">ANISH SINHA</span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`relative rounded-lg px-3 py-2 font-mono text-xs tracking-wider transition-colors ${
                  isActive ? 'text-[#f0f4fc]' : 'text-[#8ea0bc] hover:text-[#f0f4fc]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : 'nav-active-pill'}
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-[#2a4259] bg-[#101c2e]"
                  />
                )}
                <span className="mr-1.5 text-[10px] text-[#c3f85c]/80">{item.code}</span>
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-1 left-3 h-[2px] rounded-full bg-gradient-to-r from-[#c3f85c] to-[#5ce1e6]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right External Links + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Anish Sinha on GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#223246] bg-[#0c1422] text-[#bdc9db] transition-colors hover:border-[#5ce1e6] hover:text-[#5ce1e6]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Anish Sinha on LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#223246] bg-[#0c1422] text-[#bdc9db] transition-colors hover:border-[#5ce1e6] hover:text-[#5ce1e6]"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#223246] bg-[#0c1422] text-[#f0f4fc] transition-colors hover:border-[#5ce1e6] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#1e2d42] bg-[#080d17] md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 font-mono text-xs tracking-wider ${
                      isActive
                        ? 'border-[#5ce1e6]/50 bg-[#101c2e] text-[#f0f4fc]'
                        : 'border-transparent text-[#9fb1cb] hover:bg-[#0d1624] hover:text-[#f0f4fc]'
                    }`}
                  >
                    <span>
                      <span className="mr-2 text-[#c3f85c]">{item.code}</span>
                      {item.label}
                    </span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#5ce1e6]" />}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
