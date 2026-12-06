'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { WEDDING_CONFIG } from '@/config/wedding';
import { FloralDivider } from '@/components/motifs/FloralDivider';

export function GallerySection() {
  const t = useTranslations('gallery');
  const locale = useLocale() as 'en' | 'hi';
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const items = WEDDING_CONFIG.gallery;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % items.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, items.length]);

  return (
    <section id="gallery" className="bg-ivory-100 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-700">
            {t('eyebrow')}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-maroon-900 sm:text-5xl">
            {t('title')}
          </h2>
          <FloralDivider className="my-3" />
          <p className="mx-auto max-w-xl text-sm text-espresso-muted sm:text-base">
            {t('subtitle')}
          </p>
        </div>

        {/* Masonry columns */}
        <div className="mt-12 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-gold-400/50 bg-ivory-200 text-left shadow-royal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              <div
                className={`relative w-full ${
                  item.aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-[4/3]'
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt[locale]}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-maroon-950/80 via-maroon-950/20 to-transparent p-4">
                  <p className="font-serif text-base text-ivory-50">{item.caption[locale]}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={items[selectedIndex].caption[locale]}
          className="fixed inset-0 z-50 flex items-center justify-center bg-maroon-950/95 p-4 backdrop-blur-md"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            aria-label={t('close')}
            onClick={() => setSelectedIndex(null)}
            className="absolute right-4 top-4 rounded-full bg-ivory-50/15 p-2.5 text-ivory-50 transition hover:bg-gold-500/30"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label={t('prev')}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((selectedIndex - 1 + items.length) % items.length);
            }}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-ivory-50/15 p-2.5 text-ivory-50 transition hover:bg-gold-500/30 sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            className="relative max-h-[82vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-gold-400/50 bg-maroon-950"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[65vh] w-full sm:h-[75vh]">
              <Image
                src={items[selectedIndex].src}
                alt={items[selectedIndex].alt[locale]}
                fill
                sizes="95vw"
                className="object-contain"
              />
            </div>
            <p className="bg-maroon-950 px-5 py-3 text-center font-serif text-lg text-gold-200">
              {items[selectedIndex].caption[locale]}
            </p>
          </div>

          <button
            type="button"
            aria-label={t('next')}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((selectedIndex + 1) % items.length);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-ivory-50/15 p-2.5 text-ivory-50 transition hover:bg-gold-500/30 sm:right-6"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}
