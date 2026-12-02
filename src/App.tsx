/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { AwardsPressSection } from './components/AwardsPressSection';
import { ContactSection } from './components/ContactSection';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { MediaModal, ModalState } from './components/MediaModal';
import { Navbar } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { WorksSection } from './components/WorksSection';

export type ThemeMode = 'light' | 'dark';
const THEME_STORAGE_KEY = 'samsulhuda_theme';

export default function App() {
  const [modal, setModal] = useState<ModalState>(null);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#0B101B] transition-colors duration-200 dark:bg-[#0B101B] dark:text-[#F8FAFC]">
        <ScrollProgressBar />
        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main>
          <HeroSection onWatchShowreel={(work) => setModal({ type: 'work', work })} />

          <WorksSection onSelectWork={(work) => setModal({ type: 'work', work })} />

          <AboutSection />

          <GallerySection
            onOpenGallery={(items, index) => setModal({ type: 'gallery', items, index })}
          />

          <AwardsPressSection
            onSelectAwardImage={(src, title, subtitle) =>
              setModal({ type: 'image', src, title, subtitle })
            }
            onSelectPress={(item) => setModal({ type: 'press', item })}
          />

          <ContactSection />
        </main>

        <footer className="border-t border-slate-200 bg-[#F1F5F9] py-7 transition-colors duration-200 dark:border-white/10 dark:bg-[#070B13]">
          <div className="mx-auto max-w-6xl px-6 text-xs text-slate-600 dark:text-slate-400">
            <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
              <p>© 2026 Md Samsul Huda · samsulhuda.com</p>
              <p>Actor &amp; Director · General Secretary, BABISAS · Dhaka</p>
            </div>
            <div className="mt-4 flex items-center justify-center border-t border-slate-200/80 pt-4 dark:border-white/10">
              <p className="inline-flex items-center gap-1.5 tracking-wide text-slate-500 dark:text-slate-400">
                <span>Website Developed by</span>
                <a
                  href="https://www.facebook.com/leadnestitbd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0B101B] underline-offset-4 transition-colors hover:text-[#E11D48] hover:underline dark:text-white dark:hover:text-[#FB7185]"
                >
                  Leadnest <span className="text-[#E11D48]">IT</span>
                </a>
              </p>
            </div>
          </div>
        </footer>

        <AnimatePresence>
          {modal && (
            <MediaModal
              key={modal.type === 'work' ? modal.work.id : modal.type === 'press' ? modal.item.id : modal.type}
              modal={modal}
              onClose={() => setModal(null)}
              onNavigateGallery={(nextIndex) => {
                setModal((prev) =>
                  prev && prev.type === 'gallery' ? { ...prev, index: nextIndex } : prev
                );
              }}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
