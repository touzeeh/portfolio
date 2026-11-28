'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { SITE_DATA, type SiteProject } from '@/data/site';
import { useSpatial } from '@/context/SpatialContext';
import { StageViewport3D } from '@/components/3d/StageViewport3D';
import { TiltCard } from '@/components/ui/TiltCard';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  CubeIcon,
  RotateCcwIcon,
  TerminalIcon,
} from '@/components/ui/Icons';
import { scrollRevealVariants, VIEWPORT_CONFIG } from '@/lib/animations';

export const WorkSection: React.FC = () => {
  const {
    selectedProject,
    setSelectedProject,
    wireframeMode,
    toggleWireframeMode,
    dragYawRef,
    dragPitchRef,
    resetDragAngles,
    setInspectProject,
  } = useSpatial();

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const isDraggingRef = useRef(false);
  const lastPointRef = useRef({ x: 0, y: 0 });

  const activeProject: SiteProject =
    SITE_DATA.projects.find((p) => p.id === selectedProject) || SITE_DATA.projects[0];

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Fallback ignored cleanly
    }
  };

  const handleStageDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    lastPointRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastPointRef.current.x;
    const dy = e.clientY - lastPointRef.current.y;
    lastPointRef.current = { x: e.clientX, y: e.clientY };
    dragYawRef.current += dx * 0.01;
    dragPitchRef.current = Math.max(-0.9, Math.min(0.9, dragPitchRef.current + dy * 0.008));
  };

  const handleStageUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section id="work" className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto space-y-8">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
        variants={scrollRevealVariants}
        className="flex flex-wrap items-end justify-between gap-4"
      >
        <div className="space-y-1.5">
          <span className="text-xs font-mono text-[var(--accent)] font-medium block">
            01 · Systems
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text)]">
            Selected Work
          </h2>
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-xl hud-subpanel">
          {SITE_DATA.projects.map((p) => {
            const active = p.id === selectedProject;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedProject(p.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--accent)] text-[#050811] font-semibold'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {p.title}
              </button>
            );
          })}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Live 3D Showcase Window (Top on mobile, sticky right on desktop) */}
        <div className="order-first lg:order-last lg:col-span-6 lg:sticky lg:top-24 space-y-2.5">
          <div
            onPointerDown={handleStageDown}
            onPointerMove={handleStageMove}
            onPointerUp={handleStageUp}
            onPointerCancel={handleStageUp}
            style={{ touchAction: 'pan-y' }}
            className="relative h-[270px] sm:h-[360px] lg:h-[460px] w-full rounded-2xl border border-[var(--border)] bg-transparent cursor-grab active:cursor-grabbing overflow-hidden flex flex-col justify-between p-4 select-none"
            aria-label={`Live 3D preview of ${activeProject.title}. Drag to rotate.`}
          >
            {/* Dedicated Pixel-Aligned WebGL Stage */}
            <div className="absolute inset-0">
              <StageViewport3D projectId={selectedProject} cameraZ={selectedProject === 'innersight' ? 6.4 : 5.4} />
            </div>

            <div className="relative z-10 flex items-center justify-between gap-2">
              <div className="px-2.5 py-1 rounded-md bg-[var(--surface)]/85 border border-[var(--border)] backdrop-blur-md text-xs font-mono text-[var(--text)] truncate">
                {activeProject.title} · <span className="text-[var(--accent)]">{activeProject.modelHint}</span>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setInspectProject(activeProject);
                }}
                onPointerDown={(e) => e.stopPropagation()}
                className="px-2.5 py-1 rounded-md bg-[var(--surface)]/85 border border-[var(--border)] hover:border-[var(--accent)] text-xs font-mono text-[var(--accent)] backdrop-blur-md cursor-pointer transition-colors shrink-0 whitespace-nowrap"
              >
                Orbit 360°
              </button>
            </div>

            <div
              className="relative z-10 flex items-center justify-between gap-2"
              onPointerDown={(e) => e.stopPropagation()}
            >
              <span className="text-[11px] font-mono text-[var(--text-muted)] px-2.5 py-1 rounded-md bg-[var(--surface)]/85 border border-[var(--border)] backdrop-blur-md">
                Drag stage · WebGL
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={toggleWireframeMode}
                  className={`px-2.5 py-1 rounded-md border text-[11px] font-mono backdrop-blur-md transition-colors cursor-pointer ${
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
                  className="p-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)]/85 text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--accent)] backdrop-blur-md cursor-pointer transition-colors"
                  aria-label="Reset camera angle"
                >
                  <RotateCcwIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Direct Project Cards */}
        <div className="order-last lg:order-first lg:col-span-6 space-y-4">
          {SITE_DATA.projects.map((project) => {
            const isSelected = project.id === selectedProject;
            return (
              <div
                key={project.id}
                onMouseEnter={() => setSelectedProject(project.id)}
              >
                <TiltCard
                  borderRadius="lg"
                  className={`hud-panel p-5 sm:p-6 rounded-2xl transition-[border-color,box-shadow] duration-200 ${
                    isSelected ? '!border-[var(--accent)]/60' : ''
                  }`}
                >
                  <div className="space-y-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project.id)}
                        className="text-left focus:outline-none group cursor-pointer"
                      >
                        <h3 className="font-display text-xl font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs font-mono text-[var(--accent)] mt-0.5">
                          {project.tagline}
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedProject(project.id);
                          setInspectProject(project);
                        }}
                        className="px-2.5 py-1.5 rounded-lg hud-subpanel text-[11px] font-mono text-[var(--text)] hover:border-[var(--accent)] inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap transition-colors cursor-pointer"
                      >
                        <CubeIcon className="w-3.5 h-3.5 text-[var(--accent)]" />
                        <span>360° 3D</span>
                      </button>
                    </div>

                    <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-[58ch]">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="hud-subpanel px-2.5 py-1 rounded-md text-xs font-mono tabular-nums"
                        >
                          <span className="text-[var(--accent)] font-semibold">{m.value}</span>{' '}
                          <span className="text-[var(--text-muted)]">{m.label}</span>
                        </div>
                      ))}
                    </div>

                    {project.installCmd && (
                      <div className="hud-subpanel px-3 py-2 rounded-lg flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <TerminalIcon className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                          <code className="text-xs font-mono text-[var(--text)] truncate select-all">
                            {project.installCmd}
                          </code>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(project.id, project.installCmd!)}
                          className="p-1.5 rounded-md border border-[var(--border)] hover:border-[var(--accent)] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors shrink-0 cursor-pointer"
                          aria-label="Copy clone command"
                        >
                          {copiedId === project.id ? (
                            <CheckIcon className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <CopyIcon className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border)]">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span key={tech} className="tech-chip">
                            {tech}
                          </span>
                        ))}
                      </div>

                      {project.links.codeUrl && (
                        <a
                          href={project.links.codeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text)] hover:text-[var(--accent)] transition-colors"
                        >
                          <span>Source</span>
                          <ArrowUpRightIcon className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </TiltCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
