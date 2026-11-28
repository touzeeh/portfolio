'use client';

import React, { useState, useEffect, useSyncExternalStore } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { SITE_DATA } from '@/data/site';
import { ANIMATION_FLAGS } from '@/config/animations';

const emptySubscribe = () => () => {};
const TRACK_HEIGHT = 200;

export const WayfindingRouteLine: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    damping: 24,
    stiffness: 220,
    mass: 0.15,
  });

  const agentY = useTransform(smoothProgress, [0, 1], [4, TRACK_HEIGHT - 4]);

  const waypoints = [
    { id: 'hero', label: '00 Entry' },
    ...SITE_DATA.nav.map((n, i) => ({ id: n.id, label: `0${i + 1} ${n.label}` })),
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < 240) {
        setActiveSection('hero');
        return;
      }

      const focalY = window.innerHeight * 0.35;
      let closestId = 'hero';
      let closestDist = Infinity;

      for (const item of SITE_DATA.nav) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= focalY + 160 && rect.bottom >= focalY - 120) {
            const dist = Math.abs(rect.top - focalY);
            if (dist < closestDist) {
              closestDist = dist;
              closestId = item.id;
            }
          }
        }
      }
      setActiveSection(closestId);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNodeClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <aside
      aria-label="3D spatial camera depth track"
      className="hidden min-[1240px]:flex fixed left-6 2xl:left-10 top-1/2 -translate-y-1/2 z-40 flex-col items-center pointer-events-none select-none"
    >
      <span className="font-mono text-[10px] tracking-wider text-[var(--text-muted)] mb-3 opacity-80">
        Z-DEPTH
      </span>

      <div className="relative flex flex-col items-center w-6 h-[200px]">
        <svg
          className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
          viewBox={`0 0 24 ${TRACK_HEIGHT}`}
          fill="none"
        >
          <line
            x1="12"
            y1="4"
            x2="12"
            y2={TRACK_HEIGHT - 4}
            stroke="var(--border)"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />

          {ANIMATION_FLAGS.wayfindingRoute && (
            <motion.line
              x1="12"
              y1="4"
              x2="12"
              y2={TRACK_HEIGHT - 4}
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinecap="round"
              style={{
                pathLength: shouldReduceMotion ? scrollYProgress : smoothProgress,
              }}
            />
          )}

          {mounted && ANIMATION_FLAGS.wayfindingRoute && !shouldReduceMotion && (
            <motion.circle
              cx="12"
              style={{ cy: agentY }}
              r="3.2"
              fill="#ffffff"
            />
          )}
        </svg>

        <div className="absolute top-0 bottom-0 flex flex-col justify-between py-1 pointer-events-auto">
          {waypoints.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNodeClick(item.id)}
                className="group relative flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded p-1 cursor-pointer"
                aria-label={`Jump to ${item.label}`}
              >
                <div
                  className={`w-2.5 h-2.5 rounded-full border transition-[transform,background-color,border-color] duration-200 ${
                    isActive
                      ? 'bg-[var(--accent)] border-white scale-125'
                      : 'bg-[var(--surface-2)] border-[var(--border)] group-hover:border-[var(--accent)]'
                  }`}
                />

                <span
                  className={`absolute left-7 font-mono text-[11px] whitespace-nowrap px-2 py-0.5 rounded bg-[var(--surface)]/90 border border-[var(--border)] backdrop-blur-sm transition-[opacity,transform,border-color] duration-150 select-none pointer-events-none ${
                    isActive
                      ? 'text-[var(--text)] opacity-100 translate-x-0 border-[var(--accent)]/40'
                      : 'text-[var(--text-muted)] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
};
