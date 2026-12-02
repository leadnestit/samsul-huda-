import { AWARDS, AwardItem, PRESS_CLIPPINGS, PressItem } from '../data/directorData';
import { SectionTransition } from './SectionTransition';

interface AwardsPressSectionProps {
  onSelectAwardImage: (src: string, title: string, subtitle: string) => void;
  onSelectPress: (item: PressItem) => void;
}

export function AwardsPressSection({
  onSelectAwardImage,
  onSelectPress,
}: AwardsPressSectionProps) {
  const handleAwardClick = (award: AwardItem) => {
    if (award.image) {
      onSelectAwardImage(award.image, award.title, `${award.organization} · ${award.year}`);
    }
  };

  return (
    <div className="border-t border-slate-200 bg-[#F8FAFC] transition-colors duration-200 dark:border-white/10 dark:bg-[#0D1321]">
      {/* Recognition / Honorary Awards */}
      <section id="awards" className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
        <SectionTransition className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#E11D48]">
              Recognition
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.98] tracking-tight text-[#0B101B] dark:text-white">
              Honorary
              <br />
              Awards
            </h2>

            <div className="mt-8 divide-y divide-slate-200 border-t border-b border-slate-200 dark:divide-white/10 dark:border-white/10">
              {AWARDS.map((award) => (
                <button
                  key={award.id}
                  type="button"
                  onClick={() => handleAwardClick(award)}
                  className="group flex w-full items-baseline justify-between gap-4 py-4 text-left transition-colors hover:bg-slate-900/[0.03] dark:hover:bg-white/[0.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#0B101B] group-hover:text-[#E11D48] dark:text-white transition-colors">
                      {award.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{award.organization}</p>
                  </div>
                  <span className="text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                    {award.year}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Award Ceremony & Official AJFB Certificate Visuals */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            <button
              type="button"
              onClick={() =>
                onSelectAwardImage(
                  '/images/awards/ajfb_certificate_2022.jpg',
                  'AJFB Star Award 2022 — Certificate of Appreciation',
                  'Artist Journalist Foundation of Bangladesh · 12 November 2022'
                )
              }
              className="group relative overflow-hidden border border-slate-200 bg-slate-100 shadow-sm dark:border-white/10 dark:bg-[#131B2E] dark:shadow-none sm:col-span-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
            >
              <img
                src="/images/awards/ajfb_certificate_2022.jpg"
                alt="AJFB Star Award 2022 Certificate presented to Samsul Huda"
                referrerPolicy="no-referrer"
                className="w-full aspect-[16/10] object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 text-left">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E11D48]">
                  AJFB Star Award · 2022
                </p>
                <p className="text-sm font-medium text-white">
                  Official Director Certificate of Appreciation
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() =>
                onSelectAwardImage(
                  '/images/awards/award_03.jpg',
                  'BABISAS Honor Ceremony',
                  'Md Samsul Huda receiving crest with media leaders'
                )
              }
              className="group relative overflow-hidden border border-slate-200 bg-slate-100 shadow-sm dark:border-white/10 dark:bg-[#131B2E] dark:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
            >
              <img
                src="/images/awards/award_03.jpg"
                alt="Md Samsul Huda receiving honorary plaque"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </button>

            <button
              type="button"
              onClick={() =>
                onSelectAwardImage(
                  '/images/awards/award_01.jpg',
                  'Cultural & Stage Recognition',
                  'Honorary stage award presentation'
                )
              }
              className="group relative overflow-hidden border border-slate-200 bg-slate-100 shadow-sm dark:border-white/10 dark:bg-[#131B2E] dark:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
            >
              <img
                src="/images/awards/award_01.jpg"
                alt="Md Samsul Huda honored on stage"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </button>
          </div>
        </SectionTransition>
      </section>

      {/* As Featured In — National Press Archive */}
      <section
        id="press"
        className="border-t border-slate-200 bg-white py-16 lg:py-20 transition-colors duration-200 dark:border-white/10 dark:bg-[#0B101B]"
      >
        <SectionTransition className="mx-auto max-w-6xl px-6 text-center">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-slate-500 dark:text-slate-400">
            As Featured In · Click any publication to inspect press clipping
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-9 gap-y-5">
            {PRESS_CLIPPINGS.map((press) => (
              <button
                key={press.id}
                type="button"
                onClick={() => onSelectPress(press)}
                className="font-display text-xl sm:text-2xl font-semibold tracking-wide text-slate-700 transition-colors duration-150 hover:text-[#E11D48] dark:text-slate-300 dark:hover:text-[#E11D48] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] px-1 py-0.5"
              >
                {press.outlet}
              </button>
            ))}
          </div>
        </SectionTransition>
      </section>
    </div>
  );
}
