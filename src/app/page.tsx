'use client';

import React from 'react';
import { MotionConfig } from 'framer-motion';
import dynamic from 'next/dynamic';
import { SmoothScroll, useScrollProgress } from '@/components/ui/SmoothScroll';
import { SpatialProvider } from '@/context/SpatialContext';
import { Scene3D } from '@/components/3d/Scene3D';
import { Navbar } from '@/components/sections/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';
import { WorkSection } from '@/components/sections/WorkSection';
import { CredentialsSection } from '@/components/sections/CredentialsSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { Footer } from '@/components/sections/Footer';
import { BackToTop } from '@/components/ui/BackToTop';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { MusicProvider } from '@/components/ui/Music';
import { WayfindingRouteLine } from '@/components/ui/WayfindingRouteLine';

const ModelInspectorModal = dynamic(
  () => import('@/components/3d/ModelInspectorModal').then((m) => m.ModelInspectorModal),
  { ssr: false }
);

function PortfolioContent() {
  const { isMobile } = useScrollProgress();

  return (
    <div className="relative min-h-screen text-[var(--text)] overflow-x-hidden selection:bg-[var(--accent)]/20 selection:text-[var(--accent)]">
      {/* Continuous Full-Site 3D WebGL Spatial World */}
      <Scene3D isMobile={isMobile} />

      <Navbar />
      <WayfindingRouteLine />

      <main id="main-content" className="relative z-10 pb-8">
        <HeroSection />
        <WorkSection />
        <CredentialsSection />
        <ContactSection />
      </main>

      <Footer />
      <ModelInspectorModal />
      <BackToTop />
      <CustomCursor />
    </div>
  );
}

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <SpatialProvider>
          <MusicProvider>
            <PortfolioContent />
          </MusicProvider>
        </SpatialProvider>
      </SmoothScroll>
    </MotionConfig>
  );
}
