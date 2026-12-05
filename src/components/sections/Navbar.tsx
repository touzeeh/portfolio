'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useReducedMotion, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';
import { SITE_DATA } from '@/data/site';
import { ArrowUpRightIcon, MenuIcon, XIcon } from '@/components/ui/Icons';
import { SHARED_EASE } from '@/lib/animations';
import { ANIMATION_FLAGS } from '@/config/animations';

const MusicDock = dynamic(
  () => import('@/components/ui/Music').then((m) => m.MusicDock),
  {
    ssr: false,
    loading: () => (
      <div className="w-7 h-7 rounded-full border border-[var(--border)] opacity-40 shrink-0" />
    ),
  }
);

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const lensRef = useRef<{ destroy?: () => void; setTint?: (tint: string) => void } | null>(null);
  const isMountedRef = useRef(true);

  // Apply liquidGL glass effect strictly to the center navbar pill
  useEffect(() => {
    isMountedRef.current = true;

    const initLiquidGL = async () => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) return;
      const pillElement = document.getElementById('navbar-pill');
      if (!pillElement) return;

      try {
        const liquidGLModule = await import('liquid-gl');
        const liquidGL = liquidGLModule.default;
        if (!isMountedRef.current || !liquidGL) return;

        const instance = liquidGL({
          target: '#navbar-pill-lens',
          content: false,
          snapshot: 'body',
          engine: 'auto',
          refraction: 0.015,
          bevelDepth: 0.08,
          bevelWidth: 0.12,
          frost: 1.5,
          shadow: false,
          specular: true,
          reveal: 'none',
          tint: 'rgba(11, 19, 36, 0.50)',
        });
        if (!isMountedRef.current) {
          instance?.destroy?.();
        } else {
          lensRef.current = instance;
        }
      } catch (err) {
        console.warn('liquidGL fallback to CSS glass:', err);
      }
    };

    initLiquidGL();

    return () => {
      isMountedRef.current = false;
      try {
        lensRef.current?.destroy?.();
        lensRef.current = null;
      } catch {}
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      if (window.scrollY < 260) {
        setActiveSection('');
        return;
      }

      const focalY = window.innerHeight * 0.35;
      let closestId = '';
      let closestDist = Infinity;

      for (const item of SITE_DATA.nav) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= focalY + 140 && rect.bottom >= focalY - 100) {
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

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      const focusable = mobileMenuRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (focusable && focusable.length > 0) {
        focusable[0].focus();
      }
    } else {
      document.body.style.overflow = '';
    }

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,padding,border-color] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled && ANIMATION_FLAGS.condensedHeader
          ? 'bg-[var(--surface)]/85 backdrop-blur-xl border-b border-[var(--border)] py-2.5'
          : 'bg-transparent py-4'
      }`}
    >
      {/* Top Scroll Progress */}
      <motion.div
        style={{
          scaleX: scrollYProgress,
          transformOrigin: 'left',
        }}
        className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--accent)] pointer-events-none z-50"
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-[1fr_auto_1fr] items-center">
        {/* Left: Music Dock */}
        <div className="min-w-0 flex items-center pr-3">
          <MusicDock />
        </div>

        {/* Center: liquidGL Glass Pill Nav */}
        <nav
          id="navbar-pill"
          aria-label="Main section navigation"
          className="hidden md:flex items-center justify-center gap-1 p-1 rounded-full bg-[var(--surface-2)]/75 backdrop-blur-md border border-[var(--border)] shadow-lg relative"
        >
          <div
            id="navbar-pill-lens"
            aria-hidden="true"
            className="absolute inset-0 rounded-full pointer-events-none -z-10"
          />

          <div id="navbar-pill-content" className="flex items-center justify-center gap-1 relative z-10">
            {SITE_DATA.nav.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'text-[var(--text)] font-semibold'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activePill"
                      transition={{ type: 'spring', damping: 28, stiffness: 360 }}
                      className="absolute inset-0 rounded-full bg-[var(--surface)] border border-[var(--border)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Right: Direct Contact & Mobile Trigger */}
        <div className="flex items-center justify-end gap-2">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-[10px] btn-secondary text-xs font-medium group"
          >
            <span>Contact</span>
            <ArrowUpRightIcon className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-11 h-11 rounded-[10px] btn-icon text-[var(--text)] flex items-center justify-center cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <XIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            ref={mobileMenuRef}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: SHARED_EASE }}
            className="md:hidden fixed inset-x-0 top-[60px] bg-[var(--bg)]/95 backdrop-blur-2xl border-b border-[var(--border)] p-5 z-50"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex flex-col gap-2 max-w-sm mx-auto">
              {SITE_DATA.nav.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between w-full px-4 py-3 rounded-xl text-left text-sm font-medium transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'frost-subcard text-[var(--accent)] !border-[var(--accent)]/40 font-semibold'
                        : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-white/[0.04]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                    )}
                  </button>
                );
              })}

              <div className="pt-3 mt-1 border-t border-[var(--border)]">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('contact');
                  }}
                  className="w-full btn-primary py-3 px-4 text-sm rounded-xl flex items-center justify-center gap-2"
                >
                  <span>Contact</span>
                  <ArrowUpRightIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
