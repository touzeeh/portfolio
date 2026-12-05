'use client';

import React from 'react';
import { MotionConfig } from 'framer-motion';
import { SmoothScroll } from '@/components/ui/SmoothScroll';
import { SnowCanvas } from '@/components/winter/SnowCanvas';
import { WinterHorizon } from '@/components/winter/SnowDecor';
import { Navbar } from '@/components/sections/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';
import { WorkSection } from '@/components/sections/WorkSection';
import { CredentialsSection } from '@/components/sections/CredentialsSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { Footer } from '@/components/sections/Footer';
import { BackToTop } from '@/components/ui/BackToTop';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { MusicProvider } from '@/components/ui/Music';

function PortfolioContent() {
  return (
    <div className="relative min-h-screen winter-sky text-[var(--text)] overflow-x-hidden selection:bg-[var(--accent)]/20 selection:text-[var(--text)]">
      {/* Full-Site Polar Night Snowfall Canvas */}
      <SnowCanvas />

      <Navbar />

      <main id="main-content" className="relative z-10 pb-8">
        <HeroSection />
        <WorkSection />
        <CredentialsSection />
        <ContactSection />
      </main>

      <WinterHorizon />
      <Footer />
      <BackToTop />
      <CustomCursor />
    </div>
  );
}

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <MusicProvider>
          <PortfolioContent />
        </MusicProvider>
      </SmoothScroll>
    </MotionConfig>
  );
}
