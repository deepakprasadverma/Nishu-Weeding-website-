'use client';

import React from 'react';
import { Radio } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { FloralDivider } from '@/components/motifs/FloralDivider';

function toEmbedUrl(url: string): string {
  if (!url) return '';
  if (url.includes('/embed/')) return url;
  try {
    const parsed = new URL(url);
    const v = parsed.searchParams.get('v');
    if (v) return `https://www.youtube.com/embed/${v}`;
    if (parsed.hostname === 'youtu.be') {
      return `https://www.youtube.com/embed/${parsed.pathname.replace('/', '')}`;
    }
  } catch {
    return url;
  }
  return url;
}

export function LiveStreamSection({ streamUrl }: { streamUrl: string }) {
  const t = useTranslations('livestream');
  const embedSrc = toEmbedUrl(streamUrl);
  if (!embedSrc) return null;

  return (
    <section id="livestream" className="bg-ivory-200/50 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-4xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-maroon-700/30 bg-maroon-50 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-maroon-800">
          <Radio className="h-3.5 w-3.5 text-maroon-700" />
          {t('eyebrow')}
        </div>
        <h2 className="mt-3 font-display text-3xl font-bold text-maroon-900 sm:text-4xl">
          {t('title')}
        </h2>
        <FloralDivider className="my-3" />
        <p className="mx-auto max-w-xl text-sm text-espresso-muted sm:text-base">
          {t('subtitle')}
        </p>

        <div className="mt-8 overflow-hidden rounded-3xl border border-gold-400/60 bg-maroon-950 shadow-royal">
          <div className="aspect-video w-full">
            <iframe
              title="Wedding Live Stream"
              src={embedSrc}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
