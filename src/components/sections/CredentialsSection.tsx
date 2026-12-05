'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { SITE_DATA, type HackathonAward } from '@/data/site';
import { SnowCap } from '@/components/winter/SnowDecor';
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
    <section id="wins" className="scroll-mt-20 py-12 sm:py-20 px-4 sm:px-6 max-w-5xl mx-auto space-y-6">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
        variants={scrollRevealVariants}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-2"
      >
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text)]">
          Wins &amp; Stack
        </h2>
        <p className="text-xs font-mono text-[var(--text-muted)]">
          {SITE_DATA.personal.profileLine}
        </p>
      </motion.div>

      {/* Verified Hackathon Wins */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {SITE_DATA.hackathons.map((award) => (
          <article
            key={award.id}
            className="frost-card p-5 sm:p-6 rounded-2xl flex flex-col justify-between"
          >
            <SnowCap variant="compact" />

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
          </article>
        ))}
      </div>

      {/* Direct 3-Row Stack Matrix */}
      <div className="frost-card p-5 sm:p-6 rounded-2xl space-y-4">
        <SnowCap variant="wide" />

        {SITE_DATA.stack.map((group) => (
          <div
            key={group.title}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3.5 last:pb-0 border-b last:border-b-0 border-[var(--border)]"
          >
            <span className="text-xs font-mono text-[var(--text-muted)] shrink-0 sm:w-28">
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
                className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-[#060a13]/88 backdrop-blur-xl"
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
                    className="absolute top-3 right-3 w-10 h-10 rounded-full frost-subcard text-[var(--text-muted)] hover:text-[var(--text)] hover:border-amber-400/60 flex items-center justify-center z-20 cursor-pointer transition-colors"
                    aria-label="Close proof dialog"
                  >
                    <XIcon size={18} />
                  </button>

                  <div className="relative w-full h-56 sm:h-64 bg-[#070b15] border-b border-[var(--border)] shrink-0">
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
