'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { Canvas } from '@react-three/fiber';
import type * as THREE from 'three';
import { OrbitControls } from '@react-three/drei';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useSpatial } from '@/context/SpatialContext';
import { SITE_DATA } from '@/data/site';
import {
  InnerSightModel,
  KarigarKartModel,
  RouteGuardModel,
} from './ProjectModels3D';
import { XIcon, CubeIcon, RotateCcwIcon } from '@/components/ui/Icons';
import { SHARED_EASE } from '@/lib/animations';

const emptySubscribe = () => () => {};

export const ModelInspectorModal: React.FC = () => {
  const { inspectProject, setInspectProject } = useSpatial();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const shouldReduceMotion = useReducedMotion();
  const [wireframe, setWireframe] = useState(false);
  const glRef = useRef<THREE.WebGLRenderer | null>(null);

  useEffect(() => {
    if (!inspectProject) {
      try {
        glRef.current?.getContext()?.getExtension('WEBGL_lose_context')?.loseContext();
        glRef.current?.dispose();
        glRef.current = null;
      } catch {}
      return;
    }
    const origOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setInspectProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = origOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [inspectProject, setInspectProject]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {inspectProject && (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.22, ease: SHARED_EASE }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-[#050811]/88 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inspector-title"
          onClick={() => setInspectProject(null)}
        >
          <motion.div
            initial={shouldReduceMotion ? { scale: 1 } : { scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={shouldReduceMotion ? { scale: 1 } : { scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.24, ease: SHARED_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="glass-modal relative w-full max-w-4xl h-[82dvh] max-h-[680px] rounded-2xl overflow-hidden flex flex-col"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[var(--border)] bg-[#070b15]/80">
              <div className="flex items-center gap-2.5 min-w-0">
                <CubeIcon className="w-4 h-4 text-[var(--accent)] shrink-0" />
                <div className="min-w-0">
                  <h3 id="inspector-title" className="font-display text-sm sm:text-base font-semibold text-[var(--text)] truncate">
                    {inspectProject.title} — 360° Model
                  </h3>
                  <p className="text-[11px] font-mono text-[var(--text-muted)] truncate">
                    {inspectProject.modelHint}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setWireframe((w) => !w)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-mono transition-colors cursor-pointer ${
                    wireframe
                      ? 'border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {wireframe ? 'Wireframe' : 'Solid'}
                </button>
                <button
                  type="button"
                  onClick={() => setInspectProject(null)}
                  className="w-10 h-10 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--accent)] flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close 3D inspector"
                >
                  <XIcon size={18} />
                </button>
              </div>
            </div>

            {/* Interactive 3D Orbit Canvas */}
            <div className="relative flex-1 min-h-0 touch-none bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.08),transparent_70%)]">
              <Canvas
                camera={{ position: [0, 0.8, 5.4], fov: 44 }}
                dpr={[1, 1.75]}
                gl={{ antialias: true, alpha: true }}
                onCreated={({ gl }) => {
                  glRef.current = gl;
                }}
              >
                <ambientLight intensity={0.85} />
                <directionalLight position={[5, 6, 7]} intensity={1.5} color="#ffffff" />
                <directionalLight position={[-5, -4, 4]} intensity={0.9} color="#22d3ee" />

                {inspectProject.id === 'innersight' && (
                  <InnerSightModel wireframe={wireframe} rotationSpeed={0} />
                )}
                {inspectProject.id === 'karigarkart' && (
                  <KarigarKartModel wireframe={wireframe} rotationSpeed={0.12} />
                )}
                {inspectProject.id === 'routeguard' && (
                  <RouteGuardModel wireframe={wireframe} />
                )}

                <OrbitControls
                  enableDamping
                  dampingFactor={0.07}
                  enablePan={false}
                  minDistance={3.2}
                  maxDistance={9}
                />
              </Canvas>

              <div className="pointer-events-none absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-[var(--surface)]/85 border border-[var(--border)] text-[11px] font-mono text-[var(--text-muted)] flex items-center gap-1.5">
                <RotateCcwIcon className="w-3 h-3 text-[var(--accent)]" />
                <span>Drag to orbit · Scroll or pinch to zoom</span>
              </div>
            </div>

            {/* Bottom Switcher Bar */}
            <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-t border-[var(--border)] bg-[#070b15]/80 overflow-x-auto">
              <div className="flex items-center gap-1.5">
                {SITE_DATA.projects.map((p) => {
                  const active = p.id === inspectProject.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setInspectProject(p)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap border transition-colors cursor-pointer ${
                        active
                          ? 'border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent)] font-semibold'
                          : 'border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]'
                      }`}
                    >
                      {p.title}
                    </button>
                  );
                })}
              </div>

              <div className="hidden sm:flex items-center gap-3 text-xs font-mono text-[var(--text-muted)] tabular-nums">
                {inspectProject.metrics.map((m) => (
                  <span key={m.label}>
                    <strong className="text-[var(--accent)]">{m.value}</strong> {m.label}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
