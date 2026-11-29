/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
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

export default function App() {
  const [modal, setModal] = useState<ModalState>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B101B] text-[#F8FAFC]">
        <ScrollProgressBar />
        <Navbar />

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

        <footer className="border-t border-white/10 bg-[#070B13] py-6">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-xs text-slate-400 sm:flex-row">
            <p>© 2026 Md Samsul Huda · samsulhuda.com</p>
            <p>Actor &amp; Director · General Secretary, BABISAS · Dhaka</p>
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
