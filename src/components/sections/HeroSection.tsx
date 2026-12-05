'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SITE_DATA } from '@/data/site';
import {
  FileTextIcon,
  ArrowUpRightIcon,
  TrophyIcon,
  GithubIcon,
  LinkedinIcon,
  GmailIcon,
  SnowflakeIcon,
} from '@/components/ui/Icons';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { SHARED_EASE } from '@/lib/animations';

export const HeroSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative min-h-[92dvh] flex flex-col justify-center items-center text-center pt-28 pb-16 px-4 sm:px-6 max-w-4xl mx-auto"
    >
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: SHARED_EASE }}
        className="flex flex-col items-center gap-6 z-10 w-full"
      >
        {/* 1st Place Winner Badge strictly on top */}
        <a
          href={SITE_DATA.personal.highlightAward.href}
          className="glass-pill inline-flex flex-wrap items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full border border-amber-400/35 hover:border-amber-400/75 text-[11px] sm:text-xs font-mono text-amber-300 transition-[border-color] duration-200 group max-w-full"
        >
          <TrophyIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="font-semibold text-amber-300">
            {SITE_DATA.personal.highlightAward.placement}
          </span>
          <span className="text-[var(--text-muted)] inline-flex items-center gap-1 whitespace-nowrap">
            <span>• {SITE_DATA.personal.highlightAward.eventName}</span>
            <span className="text-amber-400 font-bold group-hover:translate-x-0.5 transition-transform">
              →
            </span>
          </span>
        </a>

        {/* Strictly "Touzeeh" in crisp snow white */}
        <h1 className="font-display text-[clamp(3.25rem,9vw,6rem)] font-bold tracking-tight text-[var(--text)] leading-[0.98]">
          {SITE_DATA.personal.fullName}
        </h1>

        {/* Concise 1-line summary */}
        <p className="text-base sm:text-xl text-[var(--text-muted)] max-w-[44ch] leading-relaxed">
          {SITE_DATA.personal.headline}
        </p>

        {/* Actions + Official Brand Logos */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2 w-full sm:w-auto">
          <MagneticButton href="#work" className="btn-primary w-full sm:w-auto group">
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

          <div className="flex items-center justify-center gap-2">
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

      {/* Delicate Winter Frost Divider */}
      <div
        className="w-full max-w-xs mx-auto pt-16 flex items-center gap-3 opacity-45"
        aria-hidden="true"
      >
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-sky-200/40" />
        <SnowflakeIcon className="w-3.5 h-3.5 text-sky-200" />
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-sky-200/40" />
      </div>
    </section>
  );
};
