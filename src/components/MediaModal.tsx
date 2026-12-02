import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { DirectorWork, GalleryItem, PressItem } from '../data/directorData';
import { CINEMATIC_EASE } from './SectionTransition';

export type ModalState =
  | { type: 'work'; work: DirectorWork }
  | { type: 'gallery'; items: GalleryItem[]; index: number }
  | { type: 'press'; item: PressItem }
  | { type: 'image'; src: string; title: string; subtitle: string }
  | null;

interface MediaModalProps {
  modal: ModalState;
  onClose: () => void;
  onNavigateGallery: (nextIndex: number) => void;
}

export function MediaModal({ modal, onClose, onNavigateGallery }: MediaModalProps) {
  useEffect(() => {
    if (!modal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (modal.type === 'gallery') {
        if (e.key === 'ArrowRight') {
          onNavigateGallery((modal.index + 1) % modal.items.length);
        } else if (e.key === 'ArrowLeft') {
          onNavigateGallery((modal.index - 1 + modal.items.length) % modal.items.length);
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [modal, onClose, onNavigateGallery]);

  if (!modal) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 10 }}
        transition={{ duration: 0.28, ease: CINEMATIC_EASE }}
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto border border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-white/15 dark:bg-[#101726] dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="neon-hover absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-black/75 border border-white/20 text-white hover:bg-[#141A28] focus-visible:outline-none"
        >
          <X className="h-5 w-5" />
        </button>

        {modal.type === 'work' && (
          <div>
            <div className="aspect-video w-full bg-black">
              {modal.work.youtubeId ? (
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${modal.work.youtubeId}?autoplay=1&rel=0`}
                  title={modal.work.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="relative h-full w-full">
                  <img
                    src={modal.work.thumbnail}
                    alt={modal.work.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain bg-[#080C15]"
                  />
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-slate-200 pb-5 dark:border-white/10">
                <div>
                  <p className="text-xs font-medium tracking-wider uppercase text-[#E11D48]">
                    {modal.work.categoryLabel}
                    {modal.work.views ? ` · ${modal.work.views}` : ''}
                    {modal.work.year ? ` · ${modal.work.year}` : ''}
                  </p>
                  <h3 className="mt-1 font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#0B101B] dark:text-white">
                    {modal.work.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {modal.work.artist} · {modal.work.label}
                  </p>
                </div>

                {modal.work.youtubeUrl && (
                  <a
                    href={modal.work.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="neon-hover inline-flex items-center gap-2 rounded-xl bg-[#E11D48] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#BE123C] whitespace-nowrap focus-visible:outline-none"
                  >
                    Watch on YouTube
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                {modal.work.credits.map((credit) => (
                  <div key={`${credit.role}-${credit.name}`} className="border-b border-slate-200/80 pb-3 dark:border-white/5">
                    <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">{credit.role}</p>
                    <p className="mt-1 text-sm font-medium text-[#0B101B] dark:text-white">{credit.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {modal.type === 'gallery' && (
          <div className="p-4 sm:p-6">
            <div className="relative flex min-h-[300px] items-center justify-center bg-[#070B13]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={modal.items[modal.index].id}
                  src={modal.items[modal.index].src}
                  alt={modal.items[modal.index].caption}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22, ease: CINEMATIC_EASE }}
                  className="max-h-[72vh] w-auto object-contain"
                />
              </AnimatePresence>
              <button
                type="button"
                onClick={() =>
                  onNavigateGallery((modal.index - 1 + modal.items.length) % modal.items.length)
                }
                aria-label="Previous photograph"
                className="neon-hover absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-black/75 border border-white/15 text-white hover:bg-[#141A28] focus-visible:outline-none"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateGallery((modal.index + 1) % modal.items.length)}
                aria-label="Next photograph"
                className="neon-hover absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-black/75 border border-white/15 text-white hover:bg-[#141A28] focus-visible:outline-none"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#E11D48]">
                  {modal.items[modal.index].subtitle}
                </p>
                <p className="mt-1 text-base font-medium text-[#0B101B] dark:text-white">
                  {modal.items[modal.index].caption}
                </p>
              </div>
              <p className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
                {modal.index + 1} / {modal.items.length}
              </p>
            </div>
          </div>
        )}

        {modal.type === 'press' && (
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-7 bg-[#070B13] p-4 sm:p-6 flex items-center justify-center">
              <img
                src={modal.item.image}
                alt={`${modal.item.outlet} press clipping`}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-center">
              <p className="text-xs uppercase tracking-wider text-[#E11D48]">
                {modal.item.outlet} · {modal.item.date}
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0B101B] dark:text-white leading-snug">
                {modal.item.headline}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {modal.item.summary}
              </p>
              <p className="mt-6 text-xs text-slate-500 dark:text-slate-400">
                Language: {modal.item.language} · National Press Archive
              </p>
            </div>
          </div>
        )}

        {modal.type === 'image' && (
          <div className="p-4 sm:p-6">
            <div className="bg-[#070B13] flex items-center justify-center">
              <img
                src={modal.src}
                alt={modal.title}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="mt-4">
              <p className="text-xs uppercase tracking-wider text-[#E11D48]">{modal.subtitle}</p>
              <h3 className="mt-1 font-display text-2xl font-bold uppercase text-[#0B101B] dark:text-white">
                {modal.title}
              </h3>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
