import { Play } from 'lucide-react';
import { motion } from 'motion/react';
import { DIRECTOR_PROFILE, DIRECTOR_WORKS, DirectorWork, HERO_METRICS } from '../data/directorData';
import { CINEMATIC_EASE } from './SectionTransition';

interface HeroSectionProps {
  onWatchShowreel: (work: DirectorWork) => void;
}

export function HeroSection({ onWatchShowreel }: HeroSectionProps) {
  const showreelWork = DIRECTOR_WORKS[0];

  return (
    <section id="top" className="relative overflow-hidden bg-white transition-colors duration-200 dark:bg-[#0B101B]">
      {/* Subtle geometric crimson accent ribbons mirroring the director profile motif */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-12 hidden h-10 w-52 bg-[#E11D48]/85 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 hidden h-6 w-36 bg-[#E11D48]/35 lg:block"
      />

      <div className="mx-auto max-w-6xl px-6 pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: CINEMATIC_EASE }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <div className="flex items-center gap-4">
              <span className="h-[1px] w-10 bg-[#E11D48]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#E11D48]">
                {DIRECTOR_PROFILE.roles}
              </p>
            </div>

            <h1 className="mt-5 font-display text-6xl sm:text-7xl lg:text-[5.25rem] font-bold uppercase leading-[0.94] tracking-tight text-[#0B101B] dark:text-white [text-wrap:balance]">
              Md Samsul
              <br />
              Huda
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {DIRECTOR_PROFILE.tagline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onWatchShowreel(showreelWork)}
                className="neon-hover inline-flex items-center gap-2.5 rounded-xl bg-[#E11D48] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#BE123C] whitespace-nowrap focus-visible:outline-none"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Watch Showreel
              </button>

              <a
                href="#about"
                className="neon-hover inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-800 hover:bg-slate-50 hover:text-[#0B101B] dark:border-white/20 dark:bg-transparent dark:text-slate-200 dark:hover:bg-[#141A28] dark:hover:text-white whitespace-nowrap focus-visible:outline-none"
              >
                My Story
              </a>
            </div>
          </motion.div>

          {/* Right Column: Matching height editorial portrait */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: CINEMATIC_EASE }}
            className="relative lg:col-span-5"
          >
            <div className="relative h-full min-h-[380px] sm:min-h-[440px]">
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 top-4 left-4 border border-[#E11D48]/60"
              />
              <div className="relative h-full w-full overflow-hidden bg-slate-100 shadow-lg dark:bg-[#131B2E] dark:shadow-none">
                <img
                  src={DIRECTOR_PROFILE.heroPortrait}
                  alt="Md Samsul Huda — Film & Music Video Director portrait"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-width crimson metrics strip directly below hero split */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, delay: 0.1, ease: CINEMATIC_EASE }}
        className="bg-[#DC2626] text-white"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-6 gap-x-8 px-6 py-7 sm:grid-cols-3 lg:grid-cols-5">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight tabular-nums">
                {metric.value}
              </span>
              <span className="mt-1 text-xs font-medium uppercase tracking-wider text-white/90">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Subtle architectural marquee divider */}
      <div className="overflow-hidden border-b border-slate-200 bg-[#F1F5F9] py-3 transition-colors duration-200 dark:border-white/10 dark:bg-[#080C15]">
        <div className="flex w-max animate-marquee whitespace-nowrap text-xs font-medium tracking-[0.22em] uppercase text-slate-600 dark:text-slate-400">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8" aria-hidden={dup === 1}>
              <span>Selected Works</span>
              <span className="text-[#E11D48]">·</span>
              <span>Music Videos</span>
              <span className="text-[#E11D48]">·</span>
              <span>Television Dramas</span>
              <span className="text-[#E11D48]">·</span>
              <span>Short Films</span>
              <span className="text-[#E11D48]">·</span>
              <span>Bangladesh Shilpakala Academy</span>
              <span className="text-[#E11D48]">·</span>
              <span>G-Series &amp; My Sound</span>
              <span className="text-[#E11D48]">·</span>
              <span>General Secretary BABISAS</span>
              <span className="text-[#E11D48]">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
