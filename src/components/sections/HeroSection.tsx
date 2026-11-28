'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SITE_DATA } from '@/data/site';
import { useSpatial, type BuildingFloor } from '@/context/SpatialContext';
import { StageViewport3D } from '@/components/3d/StageViewport3D';
import {
  FileTextIcon,
  ArrowUpRightIcon,
  TrophyIcon,
  GithubIcon,
  LinkedinIcon,
  GmailIcon,
  CubeIcon,
  LayersIcon,
  RotateCcwIcon,
} from '@/components/ui/Icons';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { SHARED_EASE } from '@/lib/animations';

const FLOOR_OPTIONS: { id: BuildingFloor; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 0, label: 'L1' },
  { id: 1, label: 'L2' },
  { id: 2, label: 'L3' },
];

export const HeroSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { activeFloor, setActiveFloor, wireframeMode, toggleWireframeMode, dragYawRef, dragPitchRef, resetDragAngles, setInspectProject } = useSpatial();
  const isDraggingRef = useRef(false);
  const lastPointRef = useRef({ x: 0, y: 0 });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    lastPointRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastPointRef.current.x;
    const dy = e.clientY - lastPointRef.current.y;
    lastPointRef.current = { x: e.clientX, y: e.clientY };
    dragYawRef.current += dx * 0.01;
    dragPitchRef.current = Math.max(-0.8, Math.min(0.8, dragPitchRef.current + dy * 0.007));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex items-center pt-24 pb-12 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Direct Identity & Actions (7 cols) */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: SHARED_EASE }}
          className="lg:col-span-7 flex flex-col items-start gap-5 z-10"
        >
          {/* 1st Place Winner Badge strictly on top */}
          <a
            href="#proof"
            className="glass-pill inline-flex flex-wrap items-center gap-1.5 px-3 py-1.5 rounded-full border border-amber-400/35 hover:border-amber-400/75 text-[11px] sm:text-xs font-mono text-amber-300 transition-[border-color] duration-200 group max-w-full"
          >
            <TrophyIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="font-semibold text-amber-300">{SITE_DATA.personal.highlightAward.placement}</span>
            <span className="text-[var(--text-muted)] inline-flex items-center gap-1 whitespace-nowrap">
              <span>• {SITE_DATA.personal.highlightAward.eventName}</span>
              <span className="text-amber-400 font-bold group-hover:translate-x-0.5 transition-transform">→</span>
            </span>
          </a>

          {/* Name Strictly "Touzeeh" */}
          <h1 className="font-display text-[clamp(2.85rem,7.5vw,5.25rem)] font-bold tracking-tight text-[var(--text)] leading-[1.02]">
            {SITE_DATA.personal.fullName}
          </h1>

          {/* One Direct Value Sentence */}
          <p className="text-base sm:text-xl text-[var(--text-muted)] max-w-[44ch] leading-relaxed">
            {SITE_DATA.personal.headline}
          </p>

          {/* Direct Action Row */}
          <div className="flex flex-wrap items-center gap-3 pt-1 w-full sm:w-auto">
            <MagneticButton
              href="#work"
              className="btn-primary w-full sm:w-auto group"
            >
              <span>Explore work</span>
              <ArrowUpRightIcon className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" />
            </MagneticButton>

            <MagneticButton
              href={SITE_DATA.personal.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary w-full sm:w-auto"
              aria-label="Open Resume PDF"
            >
              <FileTextIcon className="w-4 h-4 text-[var(--accent)]" />
              <span>Resume</span>
            </MagneticButton>

            {/* Official Brand Logos: GitHub, LinkedIn, Gmail */}
            <div className="flex items-center gap-2">
              <MagneticButton
                href={SITE_DATA.personal.github}
                target="_blank"
                rel="noreferrer"
                className="btn-icon group"
                aria-label="GitHub Profile"
                title="GitHub"
              >
                <GithubIcon size={20} className="group-hover:scale-110 transition-transform" />
              </MagneticButton>

              <MagneticButton
                href={SITE_DATA.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-icon group"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
              >
                <LinkedinIcon size={20} className="group-hover:scale-110 transition-transform" />
              </MagneticButton>

              <MagneticButton
                href={`mailto:${SITE_DATA.personal.email}`}
                className="btn-icon group"
                aria-label="Send email"
                title="Gmail"
              >
                <GmailIcon size={20} className="group-hover:scale-110 transition-transform" />
              </MagneticButton>
            </div>
          </div>
        </motion.div>

        {/* Right: Pixel-Locked Live Interactive 3D Stage (5 cols) */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: SHARED_EASE }}
          className="lg:col-span-5 flex flex-col gap-2.5"
        >
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{ touchAction: 'pan-y' }}
            className="relative h-[250px] sm:h-[310px] lg:h-[380px] w-full rounded-2xl border border-[var(--border)] bg-transparent cursor-grab active:cursor-grabbing overflow-hidden flex flex-col justify-between p-3.5 select-none"
            aria-label="Interactive 3D architectural model viewport. Drag horizontally to rotate."
          >
            {/* Dedicated Pixel-Aligned WebGL Stage */}
            <div className="absolute inset-0">
              <StageViewport3D projectId="innersight" cameraZ={6.3} />
            </div>

            {/* Top Telemetry Readout */}
            <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--surface)]/85 border border-[var(--border)] backdrop-blur-md">
                <CubeIcon className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>InnerSight 3D</span>
              </span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setInspectProject(SITE_DATA.projects[0]);
                }}
                onPointerDown={(e) => e.stopPropagation()}
                className="px-2.5 py-1 rounded-md bg-[var(--surface)]/85 border border-[var(--border)] hover:border-[var(--accent)] text-[var(--text)] backdrop-blur-md transition-colors cursor-pointer"
              >
                360° View
              </button>
            </div>

            {/* Bottom 3D Floor & Mode Controls */}
            <div
              className="relative z-10 flex flex-wrap items-center justify-between gap-2"
              onPointerDown={(e) => e.stopPropagation()}
            >
              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[var(--surface)]/85 border border-[var(--border)] backdrop-blur-md">
                <LayersIcon className="w-3.5 h-3.5 text-[var(--text-muted)] mx-1" />
                {FLOOR_OPTIONS.map((f) => {
                  const active = activeFloor === f.id;
                  return (
                    <button
                      key={String(f.id)}
                      type="button"
                      onClick={() => setActiveFloor(f.id)}
                      className={`px-2 py-1 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                        active
                          ? 'bg-[var(--accent)] text-[#050811] font-semibold'
                          : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>

              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={toggleWireframeMode}
                  className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono backdrop-blur-md transition-colors cursor-pointer ${
                    wireframeMode
                      ? 'border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent)]'
                      : 'border-[var(--border)] bg-[var(--surface)]/85 text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {wireframeMode ? 'Wireframe' : 'Solid'}
                </button>
                <button
                  type="button"
                  onClick={resetDragAngles}
                  className="p-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)]/85 text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--accent)] backdrop-blur-md transition-colors cursor-pointer"
                  aria-label="Reset 3D angle"
                  title="Reset 3D angle"
                >
                  <RotateCcwIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
          <p className="text-[11px] font-mono text-[var(--text-muted)] text-center sm:text-right">
            Drag stage to spin 3D model
          </p>
        </motion.div>
      </div>
    </section>
  );
};
