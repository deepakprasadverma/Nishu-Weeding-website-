'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';
import { Sparkles } from 'lucide-react';
import { WEDDING_CONFIG } from '@/config/wedding';
import { Mandala } from '@/components/motifs/Mandala';
import { Button } from '@/components/ui/button';
import { useWeddingMusic } from '@/components/MusicProvider';

export function OpeningCurtain({ enabled = true }: { enabled?: boolean }) {
  const [isOpen, setIsOpen] = useState(!enabled);
  const prefersReduced = useReducedMotion();
  const t = useTranslations('common');
  const locale = useLocale() as 'en' | 'hi';
  const { startMusic } = useWeddingMusic();

  useEffect(() => {
    if (!enabled) return;
    try {
      if (window.sessionStorage.getItem('wedding_curtain_opened') === '1') {
        setIsOpen(true);
      }
    } catch {
      // Ignore storage failures
    }
  }, [enabled]);

  const handleOpen = (withMusic: boolean) => {
    if (withMusic) {
      startMusic();
    }
    try {
      window.sessionStorage.setItem('wedding_curtain_opened', '1');
    } catch {
      // Ignore storage failures
    }
    setIsOpen(true);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="opening-curtain"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.15 : 0.7, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-maroon-950"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Envelope"
        >
          {/* Left Royal Door */}
          <motion.div
            initial={{ x: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { x: '-100%' }}
            transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 border-r border-gold-400/50 bg-maroon-royal"
          >
            <Mandala className="absolute -right-28 top-1/2 h-56 w-56 -translate-y-1/2 text-gold-400/20" />
          </motion.div>

          {/* Right Royal Door */}
          <motion.div
            initial={{ x: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 border-l border-gold-400/50 bg-maroon-royal"
          >
            <Mandala className="absolute -left-28 top-1/2 h-56 w-56 -translate-y-1/2 text-gold-400/20" />
          </motion.div>

          {/* Sealed Invitation Card */}
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { scale: 1.06, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 mx-4 flex max-w-md flex-col items-center rounded-3xl border border-gold-400/70 bg-maroon-950/90 px-7 py-10 text-center shadow-2xl backdrop-blur-md sm:px-10 sm:py-12"
          >
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold-400 bg-maroon-900 shadow-gold">
              <span className="font-display text-2xl font-bold tracking-wider text-gold-200">
                {WEDDING_CONFIG.couple.monogram}
              </span>
            </div>

            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-300">
              {t('saveTheDate')} · {WEDDING_CONFIG.weddingDate.display[locale]}
            </p>

            <h2 className="mt-3 font-display text-3xl font-bold text-ivory-50 sm:text-4xl">
              {WEDDING_CONFIG.couple.bride.firstName[locale]}{' '}
              <span className="text-gold-300">&amp;</span>{' '}
              {WEDDING_CONFIG.couple.groom.firstName[locale]}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-ivory-200/90">
              {WEDDING_CONFIG.venue.name[locale]}
              <br />
              {WEDDING_CONFIG.weddingDate.city[locale]}
            </p>

            <Button
              type="button"
              variant="gold"
              size="lg"
              data-testid="open-invitation-btn"
              onClick={() => handleOpen(true)}
              className="mt-7 w-full sm:w-auto"
            >
              <Sparkles className="h-4 w-4" />
              {t('openInvitation')}
            </Button>

            <p className="mt-3 text-xs text-gold-200/80">{t('tapToEnter')}</p>

            <button
              type="button"
              onClick={() => handleOpen(false)}
              className="mt-4 text-xs text-ivory-300/70 underline-offset-4 transition hover:text-gold-200 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              {t('skipIntro')}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
