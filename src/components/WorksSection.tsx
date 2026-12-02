import { useMemo, useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { DIRECTOR_WORKS, DirectorWork, WorkCategory } from '../data/directorData';
import { CINEMATIC_EASE, SectionTransition } from './SectionTransition';

interface WorksSectionProps {
  onSelectWork: (work: DirectorWork) => void;
}

type FilterOption = 'all' | WorkCategory;

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'music-video', label: 'Music Video' },
  { id: 'drama', label: 'Drama & Short Film' },
  { id: 'model', label: 'As Model' },
];

export function WorksSection({ onSelectWork }: WorksSectionProps) {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [showAll, setShowAll] = useState(false);

  const featuredWork = DIRECTOR_WORKS.find((w) => w.featured);

  const filteredGridWorks = useMemo(() => {
    const base =
      filter === 'all'
        ? DIRECTOR_WORKS.filter((w) => !w.featured)
        : DIRECTOR_WORKS.filter((w) => w.category === filter && !(filter === 'music-video' && w.featured));
    return base;
  }, [filter]);

  const showFeaturedSpotlight =
    featuredWork && (filter === 'all' || filter === 'music-video');

  const visibleGridWorks = showAll ? filteredGridWorks : filteredGridWorks.slice(0, 9);

  return (
    <section id="works" className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
      <SectionTransition>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#E11D48]">
              Remarkable Works
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-[#0B101B] dark:text-white">
              As a Director &amp; Artist
            </h2>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            className="inline-flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filter filmography by category"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(tab.id);
                    setShowAll(false);
                  }}
                  className={`neon-hover rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 focus-visible:outline-none ${
                    active
                      ? 'bg-[#0B101B] text-white dark:bg-white dark:text-[#0B101B]'
                      : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 hover:text-[#0B101B] dark:border-white/15 dark:bg-transparent dark:text-slate-300 dark:hover:bg-[#141A28] dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${filter}-${showAll ? 'all' : 'curated'}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: CINEMATIC_EASE }}
          >
            {/* Featured Hero Work Banner */}
            {showFeaturedSpotlight && featuredWork && (
              <article className="mt-10">
                <button
                  type="button"
                  onClick={() => onSelectWork(featuredWork)}
                  className="group relative block w-full overflow-hidden border border-slate-200 bg-slate-100 text-left shadow-sm dark:border-white/10 dark:bg-[#131B2E] dark:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                >
                  <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden">
                    <img
                      src={featuredWork.thumbnail}
                      alt={`${featuredWork.title} — directed by Md Samsul Huda`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15" />

                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 sm:p-10">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E11D48]">
                          Featured · {featuredWork.views} · {featuredWork.label}
                        </p>
                        <h3 className="mt-2 font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white">
                          {featuredWork.title}
                        </h3>
                        <p className="mt-2 text-sm text-slate-200">
                          {featuredWork.artist} · Directed by Md Samsul Huda
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#E11D48] text-white transition-transform duration-200 group-hover:scale-105"
                      >
                        <Play className="h-5 w-5 fill-current ml-0.5" />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            )}

            {/* 3-Column Bento Grid of Works */}
            <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
              {visibleGridWorks.map((work, idx) => (
                <motion.article
                  key={work.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(idx * 0.03, 0.25),
                    ease: CINEMATIC_EASE,
                  }}
                  className="group"
                >
                  <button
                    type="button"
                    onClick={() => onSelectWork(work)}
                    className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-[#131B2E]">
                      <img
                        src={work.thumbnail}
                        alt={`${work.title} — ${work.artist}`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/75 border border-white/25 text-white transition-colors duration-150 group-hover:bg-[#E11D48] group-hover:border-[#E11D48]"
                      >
                        <Play className="h-4 w-4 fill-current ml-0.5" />
                      </span>
                    </div>

                    <div className="mt-3.5">
                      <h3 className="font-display text-xl font-bold uppercase tracking-wide text-[#0B101B] group-hover:text-[#E11D48] dark:text-white transition-colors">
                        {work.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                        <span>{work.artist}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{work.label}</span>
                        {work.views && (
                          <>
                            <span aria-hidden="true"> · </span>
                            <span className="text-slate-900 dark:text-slate-200 font-medium tabular-nums">
                              {work.views}
                            </span>
                          </>
                        )}
                      </p>
                    </div>
                  </button>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Expand / YouTube Archive Footer */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
          {filteredGridWorks.length > 9 && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="neon-hover rounded-xl border border-slate-300 bg-white px-7 py-3 text-xs font-semibold uppercase tracking-wider text-[#0B101B] hover:bg-slate-50 dark:border-white/20 dark:bg-transparent dark:text-white dark:hover:bg-[#141A28] whitespace-nowrap focus-visible:outline-none"
            >
              {showAll
                ? 'Show Curated Selection'
                : `View All ${filteredGridWorks.length} Works in Archive`}
            </button>
          )}

          <a
            href="https://www.youtube.com/@samsulhudabd"
            target="_blank"
            rel="noreferrer"
            className="neon-hover inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-3 text-xs font-semibold uppercase tracking-wider text-slate-700 hover:bg-slate-50 hover:text-[#0B101B] dark:border-white/15 dark:bg-transparent dark:text-slate-300 dark:hover:bg-[#141A28] dark:hover:text-white whitespace-nowrap focus-visible:outline-none"
          >
            View All 50+ Works on YouTube
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </SectionTransition>
    </section>
  );
}
