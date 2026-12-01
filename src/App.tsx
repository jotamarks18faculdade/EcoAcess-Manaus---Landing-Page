/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { useEffect, useState } from 'react';
import { AccessibilitySection } from './components/AccessibilitySection';
import { DownloadModal } from './components/DownloadModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ImpactSection } from './components/ImpactSection';
import { SmartDisposalSection } from './components/SmartDisposalSection';
import { SuggestionsSection } from './components/SuggestionsSection';
import { TechMethodologySection } from './components/TechMethodologySection';

export type ThemeMode = 'light' | 'dark' | 'high-contrast';

export default function App() {
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [platform, setPlatform] = useState<'ios' | 'android'>('android');
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('ecoacess-theme');
      if (saved === 'light' || saved === 'dark' || saved === 'high-contrast') {
        return saved;
      }
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'high-contrast');
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'high-contrast') {
      root.classList.add('dark', 'high-contrast');
    }
    try {
      window.localStorage.setItem('ecoacess-theme', theme);
    } catch {
      // Ignore storage failures
    }
  }, [theme]);

  const handleOpenDownload = (selectedPlatform?: 'ios' | 'android') => {
    if (selectedPlatform) {
      setPlatform(selectedPlatform);
    }
    setDownloadModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-on-primary)]"
        >
          Pular para o conteúdo principal
        </a>

        <Header onOpenDownload={handleOpenDownload} />

        <main id="conteudo-principal">
          <HeroSection
            onOpenDownload={handleOpenDownload}
            theme={theme}
            onChangeTheme={setTheme}
          />
          <SmartDisposalSection />
          <AccessibilitySection theme={theme} onChangeTheme={setTheme} />
          <ImpactSection />
          <TechMethodologySection />
          <SuggestionsSection />
        </main>

        <Footer onOpenDownload={handleOpenDownload} />

        <DownloadModal
          open={downloadModalOpen}
          initialPlatform={platform}
          onClose={() => setDownloadModalOpen(false)}
          onSelectPlatform={setPlatform}
        />
      </div>
    </MotionConfig>
  );
}
