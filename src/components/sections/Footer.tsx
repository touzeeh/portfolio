'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SITE_DATA } from '@/data/site';
import { GithubIcon, LinkedinIcon, GmailIcon } from '@/components/ui/Icons';
import { SHARED_EASE } from '@/lib/animations';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 py-8 px-4 sm:px-6 bg-[var(--surface)]/75 backdrop-blur-xl text-[var(--text-muted)] text-sm transition-colors">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Copyright */}
        <p className="font-mono text-xs">
          © 2026 <span className="text-[var(--text)] font-semibold">Touzeeh</span>. Built with calm precision.
        </p>

        {/* Social Links with spring animations (44px touch targets) */}
        <div className="flex items-center gap-2">
          <motion.a
            href={SITE_DATA.personal.github}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.12, y: -2 }}
            whileTap={{ scale: 0.92 }}
            transition={{ duration: 0.18, ease: SHARED_EASE }}
            className="btn-icon w-11 h-11 rounded-[10px] flex items-center justify-center transition-colors group"
            aria-label="GitHub Profile"
            title="GitHub Profile"
          >
            <GithubIcon size={18} className="group-hover:scale-110 transition-transform text-white" />
          </motion.a>

          <motion.a
            href={SITE_DATA.personal.linkedin}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.12, y: -2 }}
            whileTap={{ scale: 0.92 }}
            transition={{ duration: 0.18, ease: SHARED_EASE }}
            className="btn-icon w-11 h-11 rounded-[10px] flex items-center justify-center transition-colors group"
            aria-label="LinkedIn Profile"
            title="LinkedIn Profile"
          >
            <LinkedinIcon size={18} className="group-hover:scale-110 transition-transform" />
          </motion.a>

          <motion.a
            href={`mailto:${SITE_DATA.personal.email}`}
            whileHover={{ scale: 1.12, y: -2 }}
            whileTap={{ scale: 0.92 }}
            transition={{ duration: 0.18, ease: SHARED_EASE }}
            className="btn-icon w-11 h-11 rounded-[10px] flex items-center justify-center transition-colors group"
            aria-label="Send direct email"
            title="Send direct email"
          >
            <GmailIcon size={18} className="group-hover:scale-110 transition-transform" />
          </motion.a>
        </div>
      </div>
    </footer>
  );
};
