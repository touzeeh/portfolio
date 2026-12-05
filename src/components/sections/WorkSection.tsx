'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SITE_DATA } from '@/data/site';
import { SnowCap } from '@/components/winter/SnowDecor';
import { ArrowUpRightIcon, TrophyIcon } from '@/components/ui/Icons';
import { scrollRevealVariants, VIEWPORT_CONFIG } from '@/lib/animations';

export const WorkSection: React.FC = () => {
  const [featured, ...supporting] = SITE_DATA.projects;

  return (
    <section id="work" className="scroll-mt-20 py-12 sm:py-20 px-4 sm:px-6 max-w-5xl mx-auto space-y-6">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
        variants={scrollRevealVariants}
      >
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text)]">
          Selected Work
        </h2>
      </motion.div>

      {/* Flagship Featured Project (Full-Width Frost Card with Snow Cap) */}
      {featured && (
        <article className="frost-card rounded-2xl p-5 sm:p-7">
          <SnowCap variant="wide" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text)]">
                {featured.title}
              </h3>

              {featured.highlight && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-[11px] font-mono text-amber-300">
                  <TrophyIcon className="w-3 h-3 text-amber-400" />
                  <span>{featured.highlight}</span>
                </span>
              )}
            </div>

            <span className="text-xs font-mono text-[var(--accent)] tabular-nums">
              {featured.metrics.map((m) => `${m.value} ${m.label}`).join(' · ')}
            </span>
          </div>

          <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-[60ch] mt-3">
            {featured.summary}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 mt-4 border-t border-[var(--border)]">
            <div className="flex flex-wrap gap-1.5">
              {featured.stack.map((tech) => (
                <span key={tech} className="tech-chip">
                  {tech}
                </span>
              ))}
            </div>

            {featured.links.codeUrl && (
              <a
                href={featured.links.codeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text)] hover:text-[var(--accent)] transition-colors"
              >
                <span>Code</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </article>
      )}

      {/* Supporting 2 Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {supporting.map((project) => (
          <article
            key={project.id}
            className="frost-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
          >
            <SnowCap variant="compact" />

            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[var(--text)]">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-[var(--accent)] mt-0.5 tabular-nums">
                    {project.metrics.map((m) => `${m.value} ${m.label}`).join(' · ')}
                  </p>
                </div>

                {project.links.codeUrl && (
                  <a
                    href={project.links.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg frost-subcard text-xs font-mono text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors shrink-0"
                    aria-label={`${project.title} source code`}
                  >
                    <span>Code</span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {project.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-[var(--border)]">
              {project.stack.map((tech) => (
                <span key={tech} className="tech-chip">
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
