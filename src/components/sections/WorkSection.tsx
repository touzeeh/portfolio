'use client';

import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { SITE_DATA, type SiteProject } from '@/data/site';
import { useSpatial } from '@/context/SpatialContext';
import { StageViewport3D } from '@/components/3d/StageViewport3D';
import { ArrowUpRightIcon, CubeIcon, RotateCcwIcon } from '@/components/ui/Icons';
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

  const isDraggingRef = useRef(false);
  const lastPointRef = useRef({ x: 0, y: 0 });

  const activeProject: SiteProject =
    SITE_DATA.projects.find((p) => p.id === selectedProject) || SITE_DATA.projects[0];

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
    <section id="work" className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto space-y-6 sm:space-y-8">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
        variants={scrollRevealVariants}
        className="flex flex-wrap items-center justify-between gap-4"
      >
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text)]">
          Selected Work
        </h2>

        {/* Compact Model Switcher (visible mainly on mobile & quick jump) */}
        <div className="inline-flex items-center gap-1 p-1 rounded-xl hud-subpanel lg:hidden">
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Clean Direct Project List (Left 6 cols) */}
        <div className="order-last lg:order-first lg:col-span-6 flex flex-col justify-between gap-3.5">
          {SITE_DATA.projects.map((project) => {
            const isSelected = project.id === selectedProject;
            return (
              <div
                key={project.id}
                onMouseEnter={() => setSelectedProject(project.id)}
                className={`hud-panel p-5 rounded-2xl transition-[border-color,background-color] duration-200 flex items-start justify-between gap-3 ${
                  isSelected
                    ? '!border-[var(--accent)]/55 bg-[var(--surface-2)]/70'
                    : 'hover:border-[var(--border-bright)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project.id)}
                  aria-pressed={isSelected}
                  className="min-w-0 flex-1 text-left space-y-1.5 cursor-pointer rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <h3
                      className={`font-display text-lg font-semibold transition-colors ${
                        isSelected ? 'text-[var(--accent)]' : 'text-[var(--text)]'
                      }`}
                    >
                      {project.title}
                    </h3>
                    <span className="text-xs font-mono text-[var(--text-muted)] tabular-nums">
                      {project.metrics.map((m) => `${m.value} ${m.label}`).join(' · ')}
                    </span>
                  </div>

                  <p className="text-sm text-[var(--text-muted)] leading-snug max-w-[54ch]">
                    {project.summary}
                  </p>

                  <p className="text-xs font-mono text-[var(--text-muted)]/85 pt-0.5">
                    {project.stack.join(' · ')}
                  </p>
                </button>

                {project.links.codeUrl ? (
                  <a
                    href={project.links.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg hud-subpanel text-xs font-mono text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors shrink-0"
                    aria-label={`${project.title} source code`}
                  >
                    <span>Code</span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProject(project.id);
                      setInspectProject(project);
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hud-subpanel text-xs font-mono text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors shrink-0 cursor-pointer"
                    aria-label={`Inspect ${project.title} in 3D`}
                  >
                    <CubeIcon className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>3D</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Clean Live 3D Showcase Window (Right 6 cols, Top on Mobile) */}
        <div className="order-first lg:order-last lg:col-span-6 flex flex-col">
          <div
            onPointerDown={handleStageDown}
            onPointerMove={handleStageMove}
            onPointerUp={handleStageUp}
            onPointerCancel={handleStageUp}
            style={{ touchAction: 'pan-y' }}
            className="relative h-[260px] sm:h-[340px] lg:h-full lg:min-h-[380px] w-full rounded-2xl border border-[var(--border)] bg-transparent cursor-grab active:cursor-grabbing overflow-hidden flex flex-col justify-between p-4 select-none"
            aria-label={`Live 3D preview of ${activeProject.title}. Drag to rotate.`}
          >
            <div className="absolute inset-0">
              <StageViewport3D
                projectId={selectedProject}
                cameraZ={selectedProject === 'innersight' ? 6.4 : 5.4}
              />
            </div>

            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="px-2.5 py-1 rounded-md bg-[var(--surface)]/85 border border-[var(--border)] backdrop-blur-md text-xs font-mono text-[var(--text)]">
                {activeProject.title}
              </span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setInspectProject(activeProject);
                }}
                onPointerDown={(e) => e.stopPropagation()}
                className="px-2.5 py-1 rounded-md bg-[var(--surface)]/85 border border-[var(--border)] hover:border-[var(--accent)] text-xs font-mono text-[var(--accent)] backdrop-blur-md cursor-pointer transition-colors"
              >
                Orbit 360°
              </button>
            </div>

            <div
              className="relative z-10 flex items-center justify-end gap-1.5"
              onPointerDown={(e) => e.stopPropagation()}
            >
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
    </section>
  );
};
