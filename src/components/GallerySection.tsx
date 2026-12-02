import { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GALLERY_ITEMS, GalleryItem } from '../data/directorData';
import { CINEMATIC_EASE, SectionTransition } from './SectionTransition';

interface GallerySectionProps {
  onOpenGallery: (items: GalleryItem[], index: number) => void;
}

type GalleryTab = 'bts' | 'interviews' | 'personalities';

const TABS: { id: GalleryTab; label: string }[] = [
  { id: 'bts', label: 'Behind the Scenes' },
  { id: 'interviews', label: 'TV Interviews' },
  { id: 'personalities', label: 'Media Personalities' },
];

export function GallerySection({ onOpenGallery }: GallerySectionProps) {
  const [activeTab, setActiveTab] = useState<GalleryTab>('bts');
  const [showAll, setShowAll] = useState(false);

  const items = useMemo(
    () => GALLERY_ITEMS.filter((item) => item.group === activeTab),
    [activeTab]
  );

  const visibleItems = showAll ? items : items.slice(0, 6);

  return (
    <section id="bts" className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
      <SectionTransition>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#E11D48]">
              On Set &amp; Media Archive
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-[#0B101B] dark:text-white">
              Behind the Scenes
            </h2>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1.5" role="tablist">
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveTab(tab.id);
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
            key={`${activeTab}-${showAll ? 'all' : 'slice'}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: CINEMATIC_EASE }}
            className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visibleItems.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.3,
                  delay: Math.min(idx * 0.03, 0.2),
                  ease: CINEMATIC_EASE,
                }}
                onClick={() => onOpenGallery(items, idx)}
                className="group relative aspect-[16/11] w-full overflow-hidden border border-slate-200 bg-slate-100 text-left dark:border-white/10 dark:bg-[#131B2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E11D48]">
                      {item.subtitle}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-white line-clamp-1">
                      {item.caption}
                    </p>
                  </div>
                  <Expand className="h-4 w-4 shrink-0 text-white/80 group-hover:text-white" />
                </div>
              </motion.button>
            ))}
          </motion.div>
        </AnimatePresence>

        {items.length > 6 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="neon-hover rounded-xl border border-slate-300 bg-white px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-800 hover:bg-slate-50 hover:text-[#0B101B] dark:border-white/20 dark:bg-transparent dark:text-slate-200 dark:hover:bg-[#141A28] dark:hover:text-white whitespace-nowrap focus-visible:outline-none"
            >
              {showAll ? 'Show Fewer Stills' : `View All ${items.length} Photographs`}
            </button>
          </div>
        )}
      </SectionTransition>
    </section>
  );
}
