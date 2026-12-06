'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, CalendarHeart, MapPin } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { WEDDING_CONFIG } from '@/config/wedding';
import { Mandala } from '@/components/motifs/Mandala';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function getTimeRemaining(targetISO: string): TimeRemaining {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, expired: false };
}

export function HeroSection() {
  const t = useTranslations('common');
  const locale = useLocale() as 'en' | 'hi';
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReduced ? '0%' : '18%']);

  const [countdown, setCountdown] = useState<TimeRemaining>(() =>
    getTimeRemaining(WEDDING_CONFIG.weddingDate.isoDateTime)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getTimeRemaining(WEDDING_CONFIG.weddingDate.isoDateTime));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: t('days'), value: countdown.days },
    { label: t('hours'), value: countdown.hours },
    { label: t('minutes'), value: countdown.minutes },
    { label: t('seconds'), value: countdown.seconds },
  ];

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex min-h-[92vh] items-center justify-center overflow-hidden bg-maroon-950 text-ivory-50"
    >
      {/* Parallax Couple Background */}
      <motion.div style={{ y: imageY }} className="absolute inset-0">
        <Image
          src="/images/hero-couple.jpg"
          alt={`${WEDDING_CONFIG.couple.bride.fullName.en} and ${WEDDING_CONFIG.couple.groom.fullName.en}`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-maroon-950/80 via-maroon-950/45 to-maroon-950/90" />
      </motion.div>

      {/* Ornate Mandalas */}
      <Mandala
        animate={!prefersReduced}
        className="pointer-events-none absolute -left-28 -top-28 h-80 w-80 text-gold-300/20 sm:h-96 sm:w-96"
      />
      <Mandala
        animate={!prefersReduced}
        className="pointer-events-none absolute -bottom-28 -right-28 h-80 w-80 text-gold-300/20 sm:h-96 sm:w-96"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 py-16 text-center sm:px-6">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 rounded-full border border-gold-400/60 bg-maroon-950/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold-200 backdrop-blur-sm"
        >
          <CalendarHeart className="h-3.5 w-3.5 text-gold-300" />
          <span>{WEDDING_CONFIG.weddingDate.display[locale]}</span>
        </motion.div>

        <motion.h1
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight text-ivory-50 sm:text-6xl md:text-7xl"
        >
          {WEDDING_CONFIG.couple.bride.firstName[locale]}{' '}
          <span className="block font-serif text-3xl font-normal italic text-gold-300 sm:inline sm:text-5xl">
            &amp;
          </span>{' '}
          {WEDDING_CONFIG.couple.groom.firstName[locale]}
        </motion.h1>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-4 max-w-xl font-serif text-lg italic text-ivory-200 sm:text-2xl"
        >
          {WEDDING_CONFIG.couple.tagline[locale]}
        </motion.p>

        <div className="mt-4 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gold-200 sm:text-sm">
          <MapPin className="h-4 w-4 text-gold-300" />
          <span>
            {WEDDING_CONFIG.venue.name[locale]} · {WEDDING_CONFIG.weddingDate.city[locale]}
          </span>
        </div>

        {/* Live Countdown */}
        <div
          aria-label="Wedding Countdown"
          data-testid="countdown-timer"
          className="mt-8 w-full max-w-xl"
        >
          {countdown.expired ? (
            <div className="rounded-2xl border border-gold-400/60 bg-maroon-900/80 px-6 py-4 font-display text-xl text-gold-200">
              {t('celebrationBegun')}
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2 sm:gap-4">
              {units.map((unit) => (
                <div
                  key={unit.label}
                  className="flex flex-col items-center rounded-2xl border border-gold-400/45 bg-maroon-950/75 px-2 py-3 shadow-royal backdrop-blur-md sm:px-4 sm:py-4"
                >
                  <span
                    suppressHydrationWarning
                    className="font-display text-2xl font-bold tabular-nums text-gold-200 sm:text-4xl"
                  >
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-ivory-200/85 sm:text-xs">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <a
          href="#greeting"
          className="mt-10 inline-flex flex-col items-center gap-1 text-xs font-medium uppercase tracking-widest text-gold-200/90 transition hover:text-gold-100"
        >
          <span>{t('scrollDown')}</span>
          <ChevronDown className="h-4 w-4 motion-safe:animate-bounce" />
        </a>
      </div>
    </section>
  );
}
