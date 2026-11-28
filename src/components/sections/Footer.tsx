'use client';

import React from 'react';
import { SITE_DATA } from '@/data/site';
import { GithubIcon, LinkedinIcon, GmailIcon } from '@/components/ui/Icons';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-[var(--border)] py-7 px-4 sm:px-6 bg-[var(--surface)]/70 backdrop-blur-md text-[var(--text-muted)] text-xs">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono">
          © 2026 <span className="text-[var(--text)] font-medium">{SITE_DATA.personal.fullName}</span>
        </p>

        <div className="flex items-center gap-2">
          <a
            href={SITE_DATA.personal.github}
            target="_blank"
            rel="noreferrer"
            className="btn-icon group"
            aria-label="GitHub Profile"
            title="GitHub"
          >
            <GithubIcon size={18} className="group-hover:scale-110 transition-transform" />
          </a>

          <a
            href={SITE_DATA.personal.linkedin}
            target="_blank"
            rel="noreferrer"
            className="btn-icon group"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
          >
            <LinkedinIcon size={18} className="group-hover:scale-110 transition-transform" />
          </a>

          <a
            href={`mailto:${SITE_DATA.personal.email}`}
            className="btn-icon group"
            aria-label="Send email"
            title="Gmail"
          >
            <GmailIcon size={18} className="group-hover:scale-110 transition-transform" />
          </a>
        </div>
      </div>
    </footer>
  );
};
