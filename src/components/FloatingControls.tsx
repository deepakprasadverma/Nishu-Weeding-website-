'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Globe, Share2, Volume2, VolumeX } from 'lucide-react';
import { WEDDING_CONFIG } from '@/config/wedding';
import { useWeddingMusic } from './MusicProvider';

export function FloatingControls() {
  const t = useTranslations('common');
  const locale = useLocale();
  const router = useRouter();
  const { isPlaying, enabled, toggleMusic } = useWeddingMusic();
  const [toast, setToast] = useState<string | null>(null);

  // Sync persisted language preference from localStorage on first mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('wedding_locale');
      if (saved && (saved === 'en' || saved === 'hi') && saved !== locale) {
        document.cookie = `NEXT_LOCALE=${saved}; path=/; max-age=31536000; SameSite=Lax`;
        router.refresh();
      }
    } catch {
      // Ignore storage access issues
    }
  }, [locale, router]);

  const handleToggleLanguage = () => {
    const nextLocale = locale === 'en' ? 'hi' : 'en';
    try {
      window.localStorage.setItem('wedding_locale', nextLocale);
    } catch {
      // Ignore
    }
    document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;
    router.refresh();
  };

  const handleShare = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    const title = WEDDING_CONFIG.seo.title;
    const text =
      locale === 'hi'
        ? `${WEDDING_CONFIG.couple.bride.firstName.hi} और ${WEDDING_CONFIG.couple.groom.firstName.hi} के शाही विवाह समारोह में पधारने का स्नेह निमंत्रण!`
        : `You are warmly invited to the wedding of ${WEDDING_CONFIG.couple.bride.firstName.en} & ${WEDDING_CONFIG.couple.groom.firstName.en} in ${WEDDING_CONFIG.weddingDate.city.en}!`;

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch {
        // User cancelled or share failed; fall back to clipboard
      }
    }

    if (typeof navigator !== 'undefined' && navigator.clipboard && url) {
      await navigator.clipboard.writeText(url);
      setToast(t('copied'));
      setTimeout(() => setToast(null), 2600);
    }
  };

  return (
    <>
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 right-4 z-50 rounded-full border border-gold-400 bg-maroon-900 px-4 py-2 text-xs font-medium text-gold-100 shadow-lg"
        >
          {toast}
        </div>
      )}

      <div
        aria-label="Quick controls"
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full border border-gold-400/60 bg-maroon-950/90 p-1.5 text-ivory-50 shadow-royal backdrop-blur-md"
      >
        <button
          type="button"
          onClick={handleToggleLanguage}
          aria-label="Toggle language"
          data-testid="language-toggle"
          className="flex h-9 items-center gap-1.5 rounded-full bg-gold-500/15 px-3 text-xs font-semibold text-gold-200 transition hover:bg-gold-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
        >
          <Globe className="h-3.5 w-3.5 text-gold-300" />
          <span>{t('switchLanguage')}</span>
        </button>

        {enabled && (
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={isPlaying ? t('muteMusic') : t('playMusic')}
            title={isPlaying ? t('muteMusic') : t('playMusic')}
            data-testid="music-toggle"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-ivory-50/10 text-gold-200 transition hover:bg-gold-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
          >
            {isPlaying ? <Volume2 className="h-4 w-4 text-gold-300" /> : <VolumeX className="h-4 w-4" />}
          </button>
        )}

        <button
          type="button"
          onClick={handleShare}
          aria-label={t('shareInvite')}
          title={t('shareInvite')}
          data-testid="share-button"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-ivory-50/10 text-gold-200 transition hover:bg-gold-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
        >
          <Share2 className="h-4 w-4" />
        </button>
      </div>
    </>
  );
}
