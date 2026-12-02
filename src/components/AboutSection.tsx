import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CAREER_TIMELINE } from '../data/directorData';
import { CINEMATIC_EASE, SectionTransition } from './SectionTransition';

export function AboutSection() {
  const [view, setView] = useState<'biography' | 'timeline'>('biography');

  return (
    <section
      id="about"
      className="border-y border-slate-200 bg-[#F8FAFC] py-20 lg:py-24 transition-colors duration-200 dark:border-white/10 dark:bg-[#0D1321]"
    >
      <SectionTransition className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Title Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#E11D48]">
              About
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-6xl font-bold uppercase leading-[0.95] tracking-tight text-[#0B101B] dark:text-white [text-wrap:balance]">
              From Chandpur
              <br />
              to the Screen
            </h2>

            <div className="mt-8 inline-flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setView('biography')}
                className={`neon-hover rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-wider whitespace-nowrap focus-visible:outline-none ${
                  view === 'biography'
                    ? 'bg-[#E11D48] text-white'
                    : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 hover:text-[#0B101B] dark:border-white/15 dark:bg-transparent dark:text-slate-300 dark:hover:bg-[#141A28] dark:hover:text-white'
                }`}
              >
                Biography
              </button>
              <button
                type="button"
                onClick={() => setView('timeline')}
                className={`neon-hover rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-wider whitespace-nowrap focus-visible:outline-none ${
                  view === 'timeline'
                    ? 'bg-[#E11D48] text-white'
                    : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 hover:text-[#0B101B] dark:border-white/15 dark:bg-transparent dark:text-slate-300 dark:hover:bg-[#141A28] dark:hover:text-white'
                }`}
              >
                Career Timeline
              </button>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: CINEMATIC_EASE }}
              className="relative mt-8 max-w-md"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 translate-x-2 translate-y-2 rounded-2xl border border-[#E11D48]/30 dark:border-[#E11D48]/35"
              />
              <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10 dark:border-white/10 dark:bg-[#141A28] dark:shadow-black/40">
                <img
                  src="/assets/aistudio/598841720_25154903020787301_5586871933013924082_n_3cdb7c16.jpg"
                  alt="Md Samsul Huda — Director Portrait"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="aspect-square w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </motion.div>
          </div>

          {/* Right Narrative / Timeline Column */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {view === 'biography' ? (
                <motion.div
                  key="biography"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: CINEMATIC_EASE }}
                  className="space-y-5 text-base leading-relaxed text-slate-700 dark:text-slate-300"
                >
                  <p>
                    Born on August 20, 1995 in Haimchar, Chandpur, Md Samsul Huda discovered his
                    passion for performance on the school stage in 2010, acting in the drama{' '}
                    <span className="text-[#0B101B] dark:text-white font-medium">“Raktokamal”</span> at Haimchar Nilkamal
                    Osmania High School. Moving to Dhaka in 2011 to study at Rajdhani Polytechnic
                    Institute, he joined <span className="text-[#0B101B] dark:text-white font-medium">Onggikar Natya Dal</span>{' '}
                    at Bangladesh Shilpakala Academy and earned recognition at the 2012 Binodon Bhuban
                    Eid Fashion Competition.
                  </p>
                  <p>
                    He stepped in front of the camera as a music video model in 2013 with Rakib
                    Mosabbir’s <span className="text-[#0B101B] dark:text-white font-medium">“Tumi Bihone”</span>, followed
                    by <span className="text-[#0B101B] dark:text-white font-medium">“Jaadure”</span>,{' '}
                    <span className="text-[#0B101B] dark:text-white font-medium">“Ei Bukete”</span>,{' '}
                    <span className="text-[#0B101B] dark:text-white font-medium">“Bishal Ek Prithibi”</span>, and{' '}
                    <span className="text-[#0B101B] dark:text-white font-medium">“Bondhure Tor Buker Vitor”</span>, as well
                    as acting in the Maasranga TV drama{' '}
                    <span className="text-[#0B101B] dark:text-white font-medium">“Unpredictable”</span>.
                  </p>
                  <p>
                    Since 2015, Samsul Huda has directed over 50 music videos, short films (
                    <span className="text-[#0B101B] dark:text-white font-medium">“Sesh Dekha”</span>,{' '}
                    <span className="text-[#0B101B] dark:text-white font-medium">“Uro Chithi”</span>,{' '}
                    <span className="text-[#0B101B] dark:text-white font-medium">“Meyeti”</span>), and television dramas (
                    <span className="text-[#0B101B] dark:text-white font-medium">“Golpota Majnur”</span>,{' '}
                    <span className="text-[#0B101B] dark:text-white font-medium">“Valobasa Emoni”</span>,{' '}
                    <span className="text-[#0B101B] dark:text-white font-medium">“Rangbaaz”</span>,{' '}
                    <span className="text-[#0B101B] dark:text-white font-medium">“Corporate Gutibaz”</span>) for leading
                    banners including G-Series, CD Choice, My Sound, Laser Vision, and Blue Dream.
                  </p>
                  <p>
                    Alongside filmmaking, he writes on film, television, music, and theatre—serving as
                    a member of <span className="text-[#0B101B] dark:text-white font-medium">BACHSAS</span> and elected
                    General Secretary of <span className="text-[#0B101B] dark:text-white font-medium">BABISAS</span> (Gov.
                    Reg. No. 07147) for the 2023–2025 term.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="timeline"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: CINEMATIC_EASE }}
                  className="space-y-6"
                >
                  {CAREER_TIMELINE.map((item, idx) => (
                    <motion.div
                      key={item.year}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: idx * 0.04,
                        ease: CINEMATIC_EASE,
                      }}
                      className="grid grid-cols-1 gap-2 border-b border-slate-200 pb-5 dark:border-white/10 sm:grid-cols-12"
                    >
                      <div className="sm:col-span-3">
                        <span className="font-display text-xl font-bold text-[#E11D48] tabular-nums">
                          {item.year}
                        </span>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{item.location}</p>
                      </div>
                      <div className="sm:col-span-9">
                        <h3 className="text-base font-semibold text-[#0B101B] dark:text-white">{item.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Studio, Labels, and Stage Training Metadata Strip */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-slate-200 pt-8 dark:border-white/10 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Based In
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#0B101B] dark:text-white">
                  Niketan, Gulshan, Dhaka
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Production Labels
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#0B101B] dark:text-white">
                  G-Series · My Sound · Blue Dream · CD Choice
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Theatre &amp; Training
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#0B101B] dark:text-white">
                  Bangladesh Shilpakala Academy · Rajdhani Polytechnic
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionTransition>
    </section>
  );
}
