import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ThemeMode } from '../App';
import { CINEMATIC_EASE } from './SectionTransition';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Works', href: '#works' },
    { label: 'About', href: '#about' },
    { label: 'Behind the Scenes', href: '#bts' },
    { label: 'Press', href: '#press' },
    { label: 'Awards', href: '#awards' },
  ];

  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md transition-colors duration-200 dark:border-white/10 dark:bg-[#0B101B]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-wider uppercase text-[#0B101B] dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] rounded-sm"
        >
          Samsul Huda
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors duration-150 hover:text-[#0B101B] hover:underline underline-offset-8 decoration-[#E11D48] decoration-2 dark:text-slate-300 dark:hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Light/Dark Switcher + Primary CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="neon-hover inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold uppercase tracking-wider text-slate-700 shadow-xs hover:text-[#0B101B] dark:border-white/15 dark:bg-[#141A28] dark:text-slate-200 dark:hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.span
                  key="sun"
                  initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  transition={{ duration: 0.18, ease: CINEMATIC_EASE }}
                  className="inline-flex items-center gap-1.5"
                >
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                  <span className="hidden sm:inline">Light</span>
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  transition={{ duration: 0.18, ease: CINEMATIC_EASE }}
                  className="inline-flex items-center gap-1.5"
                >
                  <Moon className="h-3.5 w-3.5 text-slate-800" />
                  <span className="hidden sm:inline">Dark</span>
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <a
            href="#contact"
            className="neon-hover hidden sm:inline-flex items-center justify-center rounded-xl border border-[#E11D48] bg-[#E11D48] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#BE123C] dark:bg-transparent dark:hover:bg-[#E11D48] whitespace-nowrap shrink-0 focus-visible:outline-none"
          >
            Book a Shoot
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="neon-hover inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 dark:border-white/15 dark:bg-transparent dark:text-slate-200 md:hidden focus-visible:outline-none"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: CINEMATIC_EASE }}
            className="border-t border-slate-200 bg-white px-6 py-4 dark:border-white/10 dark:bg-[#0D1321] md:hidden"
          >
            <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-sm font-medium text-slate-700 hover:text-[#0B101B] dark:text-slate-200 dark:hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="neon-hover mt-2 inline-flex items-center justify-center rounded-xl bg-[#E11D48] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white focus-visible:outline-none"
              >
                Book a Shoot
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
