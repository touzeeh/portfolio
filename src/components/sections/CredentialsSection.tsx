'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { SITE_DATA, type HackathonAward } from '@/data/site';
import { StageViewport3D } from '@/components/3d/StageViewport3D';
import { TiltCard } from '@/components/ui/TiltCard';
import { ArrowUpRightIcon, EyeIcon, TrophyIcon, XIcon } from '@/components/ui/Icons';
import { scrollRevealVariants, VIEWPORT_CONFIG, SHARED_EASE } from '@/lib/animations';

const emptySubscribe = () => () => {};

export const CredentialsSection: React.FC = () => {
  const [selectedAward, setSelectedAward] = useState<HackathonAward | null>(null);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const handleOpenProof = (award: HackathonAward, e: React.MouseEvent<HTMLElement>) => {
    lastTriggerRef.current = e.currentTarget;
    setSelectedAward(award);
  };

  const handleCloseProof = () => {
    setSelectedAward(null);
    lastTriggerRef.current?.focus();
  };

  useEffect(() => {
    if (!selectedAward) return;
    const origOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseProof();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = origOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedAward]);

  return (
    <section id="proof" className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 4 cols left open on desktop for 3D Award Prism */}
        <div className="lg:col-span-4 space-y-2">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={scrollRevealVariants}
            className="space-y-1.5"
          >
            <span className="text-xs font-mono text-[var(--accent)] font-medium block">
              02 · Credentials
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text)]">
              Wins &amp; Stack
            </h2>
          </motion.div>

          {/* Live 3D Award & Stack Prism */}
          <div className="pt-2">
            <div className="relative h-44 rounded-2xl border border-[var(--border)] bg-transparent overflow-hidden">
              <StageViewport3D projectId="credentials" cameraZ={4.5} interactiveDrag={false} />
              <span className="absolute bottom-2.5 left-3 text-[11px] font-mono text-amber-300/90 px-2 py-0.5 rounded bg-[var(--surface)]/80 border border-[var(--border)]">
                Award Prism · 3D
              </span>
            </div>
          </div>

          {/* Direct 4-Cell Fact Table */}
          <div className="pt-2 grid grid-cols-2 lg:grid-cols-1 gap-2.5">
            {SITE_DATA.facts.map((fact) => (
              <div key={fact.label} className="hud-subpanel px-3.5 py-2.5 rounded-xl">
                <span className="text-[11px] font-mono text-[var(--text-muted)] block">
                  {fact.label}
                </span>
                <span className="text-sm font-medium text-[var(--text)] block mt-0.5 tabular-nums">
                  {fact.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right 8 cols: Hackathon Wins + Clean Stack Matrix */}
        <div className="lg:col-span-8 space-y-6">
          {/* Verified Hackathon Wins */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SITE_DATA.hackathons.map((award) => (
              <TiltCard
                key={award.id}
                borderRadius="lg"
                glareColor="rgba(251, 191, 36, 0.16)"
                className="hud-panel p-5 rounded-2xl flex flex-col justify-between h-full"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="inline-flex items-center gap-1.5 text-amber-300 font-semibold">
                      <TrophyIcon className="w-3.5 h-3.5 text-amber-400" />
                      <span>{award.placement}</span>
                    </span>
                    <span className="text-[var(--text-muted)] tabular-nums">{award.year}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-semibold text-[var(--text)]">
                      {award.eventName}
                    </h3>
                    <p className="text-xs font-mono text-[var(--accent)] mt-0.5">
                      {award.projectTitle}
                    </p>
                  </div>

                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {award.summary}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[var(--border)] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={(e) => handleOpenProof(award, e)}
                    className="btn-secondary text-xs py-2 px-3 min-h-[38px]"
                  >
                    <EyeIcon className="w-3.5 h-3.5 text-amber-300" />
                    <span>View Proof</span>
                  </button>

                  <a
                    href={award.evidenceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
                  >
                    <span>Repo</span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5" />
                  </a>
                </div>
              </TiltCard>
            ))}
          </div>

          {/* Direct 3-Row Stack Matrix */}
          <div className="hud-panel p-5 sm:p-6 rounded-2xl space-y-4">
            {SITE_DATA.stack.map((group) => (
              <div
                key={group.title}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3.5 last:pb-0 border-b last:border-b-0 border-[var(--border)]"
              >
                <span className="text-xs font-mono text-[var(--text-muted)] shrink-0 sm:w-32">
                  {group.title}
                </span>
                <div className="flex flex-wrap gap-1.5 flex-1">
                  {group.items.map((item) => (
                    <span key={item} className="tech-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Proof Lightbox Modal */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {selectedAward && (
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
                transition={{ duration: 0.2, ease: SHARED_EASE }}
                onClick={handleCloseProof}
                className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-[#050811]/88 backdrop-blur-xl"
                role="dialog"
                aria-modal="true"
                aria-labelledby="proof-title"
              >
                <motion.div
                  initial={shouldReduceMotion ? { scale: 1 } : { scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={shouldReduceMotion ? { scale: 1 } : { scale: 0.95, opacity: 0 }}
                  transition={{ duration: 0.24, ease: SHARED_EASE }}
                  onClick={(e) => e.stopPropagation()}
                  className="glass-modal relative w-full max-w-2xl max-h-[88dvh] flex flex-col rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={handleCloseProof}
                    className="absolute top-3 right-3 w-10 h-10 rounded-full hud-subpanel text-[var(--text-muted)] hover:text-[var(--text)] hover:border-amber-400/60 flex items-center justify-center z-20 cursor-pointer transition-colors"
                    aria-label="Close proof dialog"
                  >
                    <XIcon size={18} />
                  </button>

                  <div className="relative w-full h-56 sm:h-64 bg-[#060913] border-b border-[var(--border)] shrink-0">
                    <Image
                      src={selectedAward.evidenceImage}
                      alt={`${selectedAward.eventName} certificate`}
                      fill
                      className="object-contain p-4"
                      priority
                    />
                  </div>

                  <div className="p-5 sm:p-6 space-y-3 overflow-y-auto">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono">
                      <span className="inline-flex items-center gap-1.5 text-amber-300 font-semibold">
                        <TrophyIcon className="w-3.5 h-3.5 text-amber-400" />
                        <span>{selectedAward.placement}</span>
                      </span>
                      <span className="text-[var(--text-muted)]">{selectedAward.year}</span>
                    </div>

                    <h3 id="proof-title" className="font-display text-xl font-semibold text-[var(--text)]">
                      {selectedAward.eventName}
                    </h3>

                    <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                      {selectedAward.summary}
                    </p>

                    <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {selectedAward.tags.map((tag) => (
                          <span key={tag} className="tech-chip">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <a
                        href={selectedAward.evidenceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-secondary text-xs py-2 px-3 min-h-[38px]"
                      >
                        <span>GitHub Proof</span>
                        <ArrowUpRightIcon className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};
