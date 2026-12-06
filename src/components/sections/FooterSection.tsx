'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUp, Heart } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { WEDDING_CONFIG } from '@/config/wedding';
import { Mandala } from '@/components/motifs/Mandala';

export function FooterSection() {
  const t = useTranslations('footer');
  const locale = useLocale() as 'en' | 'hi';

  return (
    <footer className="relative overflow-hidden bg-maroon-950 px-4 py-14 text-center text-ivory-100">
      <Mandala className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 text-gold-400/10" />

      <div className="relative z-10 mx-auto max-w-2xl space-y-4">
        <p className="font-serif text-base italic text-gold-200">{t('withLove')}</p>
        <h2 className="font-display text-3xl font-bold text-ivory-50 sm:text-4xl">
          {WEDDING_CONFIG.couple.bride.firstName[locale]} &amp;{' '}
          {WEDDING_CONFIG.couple.groom.firstName[locale]}
        </h2>
        <p className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-maroon-900/80 px-4 py-1.5 text-xs font-semibold tracking-widest text-gold-200">
          <Heart className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
          {WEDDING_CONFIG.couple.hashtag}
        </p>

        <div className="flex items-center justify-center gap-6 pt-5 text-xs text-ivory-300/80">
          <a href="#hero" className="inline-flex items-center gap-1 hover:text-gold-200">
            <ArrowUp className="h-3.5 w-3.5" />
            {t('backToTop')}
          </a>
          <Link href="/admin" className="hover:text-gold-200">
            {t('adminLink')}
          </Link>
        </div>
      </div>
    </footer>
  );
}
