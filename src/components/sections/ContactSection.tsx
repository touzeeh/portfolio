'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SITE_DATA } from '@/data/site';
import { StageViewport3D } from '@/components/3d/StageViewport3D';
import { CheckIcon, CopyIcon, GmailIcon, GithubIcon, LinkedinIcon } from '@/components/ui/Icons';
import { TiltCard } from '@/components/ui/TiltCard';
import { scrollRevealVariants, VIEWPORT_CONFIG, SHARED_EASE } from '@/lib/animations';

export const ContactSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [touched, setTouched] = useState({ name: false, email: false, message: false });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const errors: { name?: string; email?: string; message?: string } = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = 'Name required (min 2 chars).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errors.email = 'Valid email required.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters.';
    }
    return errors;
  };

  const errors = validate();
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (field: 'name' | 'email' | 'message') => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (!isValid) return;

    setStatus('loading');
    setStatusMessage('Sending...');

    const data = new FormData();
    data.append('access_key', '6efb1fda-7860-4bbc-9978-bf37460a177f');
    data.append('name', formData.name);
    data.append('email', formData.email);
    data.append('message', formData.message);
    data.append('subject', `Message from ${formData.name} via touzeeh.xyz`);
    data.append('from_name', 'touzeeh.xyz');
    data.append('botcheck', '');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      });
      const result = await response.json();

      if (result.success) {
        setStatus('success');
        setStatusMessage('Sent.');
        setFormData({ name: '', email: '', message: '' });
        setTouched({ name: false, email: false, message: false });
      } else {
        setStatus('error');
        setStatusMessage(result.message || `Email ${SITE_DATA.personal.email} directly.`);
      }
    } catch {
      setStatus('error');
      setStatusMessage(`Network error. Email ${SITE_DATA.personal.email} directly.`);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_DATA.personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${SITE_DATA.personal.email}`;
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto space-y-8">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
        variants={scrollRevealVariants}
        className="space-y-1.5"
      >
        <span className="text-xs font-mono text-[var(--accent)] font-medium block">
          03 · Contact
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text)]">
          Direct Signal
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form (7 cols) */}
        <div className="lg:col-span-7">
          <TiltCard className="hud-panel p-5 sm:p-7 rounded-2xl h-full">
            {status === 'success' ? (
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: SHARED_EASE }}
                className="text-center py-10 space-y-4"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-400/50 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckIcon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[var(--text)]">
                  Message Sent
                </h3>
                <p className="text-sm text-[var(--text-muted)]">
                  Delivered to {SITE_DATA.personal.email}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus('idle');
                    setStatusMessage('');
                  }}
                  className="btn-secondary text-xs"
                >
                  Send another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-mono text-[var(--text-muted)]">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={() => handleBlur('name')}
                      required
                      placeholder="Your name"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-[#070b15]/75 border ${
                        touched.name && errors.name
                          ? 'border-rose-400/80'
                          : 'border-[var(--border)] focus:border-[var(--accent)]'
                      } text-[var(--text)] text-sm placeholder:text-[var(--text-muted)]/60 focus:outline-none transition-[border-color] duration-150`}
                    />
                    {touched.name && errors.name && (
                      <p className="text-xs text-rose-400 font-mono">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-mono text-[var(--text-muted)]">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={() => handleBlur('email')}
                      required
                      placeholder="you@domain.com"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-[#070b15]/75 border ${
                        touched.email && errors.email
                          ? 'border-rose-400/80'
                          : 'border-[var(--border)] focus:border-[var(--accent)]'
                      } text-[var(--text)] text-sm placeholder:text-[var(--text-muted)]/60 focus:outline-none transition-[border-color] duration-150`}
                    />
                    {touched.email && errors.email && (
                      <p className="text-xs text-rose-400 font-mono">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-mono text-[var(--text-muted)]">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={() => handleBlur('message')}
                    required
                    rows={4}
                    placeholder="Role, project, or question"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-[#070b15]/75 border ${
                      touched.message && errors.message
                        ? 'border-rose-400/80'
                        : 'border-[var(--border)] focus:border-[var(--accent)]'
                    } text-[var(--text)] text-sm placeholder:text-[var(--text-muted)]/60 focus:outline-none transition-[border-color] duration-150 resize-none`}
                  />
                  {touched.message && errors.message && (
                    <p className="text-xs text-rose-400 font-mono">{errors.message}</p>
                  )}
                </div>

                {status === 'error' && (
                  <p className="text-xs text-rose-400 font-mono">{statusMessage}</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className={`btn-primary w-full text-sm ${
                    status === 'loading' ? 'opacity-70 cursor-wait' : ''
                  }`}
                >
                  {status === 'loading' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </TiltCard>
        </div>

        {/* Direct Links (5 cols) */}
        <div className="lg:col-span-5">
          <div className="hud-panel p-5 sm:p-7 rounded-2xl h-full flex flex-col justify-between gap-4">
            <div className="space-y-3">
              {/* Gmail with Copy */}
              <div className="hud-subpanel flex items-center justify-between p-3.5 rounded-xl">
                <a
                  href={`mailto:${SITE_DATA.personal.email}`}
                  className="flex items-center gap-3 flex-1 min-w-0 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center shrink-0">
                    <GmailIcon size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-mono text-[var(--text-muted)] block">Email</span>
                    <span className="text-sm font-medium text-[var(--text)] group-hover:text-[var(--accent)] transition-colors truncate block">
                      {SITE_DATA.personal.email}
                    </span>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="ml-2 px-2.5 py-1.5 rounded-lg bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] text-xs font-mono text-[var(--text-muted)] hover:text-[var(--text)] inline-flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <CheckIcon className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* GitHub */}
              <a
                href={SITE_DATA.personal.github}
                target="_blank"
                rel="noreferrer"
                className="hud-subpanel flex items-center gap-3 p-3.5 rounded-xl hover:border-[var(--accent)]/50 transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center shrink-0">
                  <GithubIcon size={18} />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-mono text-[var(--text-muted)] block">GitHub</span>
                  <span className="text-sm font-medium text-[var(--text)] group-hover:text-[var(--accent)] transition-colors truncate block">
                    github.com/{SITE_DATA.personal.githubHandle}
                  </span>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href={SITE_DATA.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hud-subpanel flex items-center gap-3 p-3.5 rounded-xl hover:border-[var(--accent)]/50 transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center shrink-0">
                  <LinkedinIcon size={18} />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-mono text-[var(--text-muted)] block">LinkedIn</span>
                  <span className="text-sm font-medium text-[var(--text)] group-hover:text-[var(--accent)] transition-colors truncate block">
                    linkedin.com/in/{SITE_DATA.personal.linkedinHandle}
                  </span>
                </div>
              </a>
            </div>

            <div className="relative h-28 rounded-xl border border-[var(--border)] bg-transparent overflow-hidden">
              <StageViewport3D projectId="signal" cameraZ={4.6} interactiveDrag={false} />
              <span className="absolute bottom-2 left-2.5 text-[10px] font-mono text-[var(--accent)] px-2 py-0.5 rounded bg-[var(--surface)]/80 border border-[var(--border)]">
                Transceiver · Active
              </span>
            </div>

            <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
              <span>Location</span>
              <span className="text-[var(--text)]">{SITE_DATA.personal.location}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
