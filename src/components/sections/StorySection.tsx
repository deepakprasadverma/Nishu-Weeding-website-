'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';
import { WEDDING_CONFIG } from '@/config/wedding';
import { FloralDivider } from '@/components/motifs/FloralDivider';

export function StorySection() {
  const t = useTranslations('story');
  const locale = useLocale() as 'en' | 'hi';
  const prefersReduced = useReducedMotion();

  return (
    <section id="story" className="bg-ivory-100 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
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

        <div className="relative mt-14 space-y-12 before:absolute before:left-5 before:top-2 before:h-[calc(100%-1rem)] before:w-[2px] before:bg-gradient-to-b before:from-gold-400 before:via-maroon-700/40 before:to-gold-400 md:before:left-1/2 md:before:-translate-x-1/2">
          {WEDDING_CONFIG.story.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.article
                key={item.id}
                initial={prefersReduced ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55 }}
                className="relative grid grid-cols-1 items-center gap-6 pl-12 md:grid-cols-2 md:gap-12 md:pl-0"
              >
                {/* Timeline dot */}
                <span
                  aria-hidden="true"
                  className="absolute left-3 top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-gold-400 bg-maroon-800 shadow-gold md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-200" />
                </span>

                <div className={isEven ? 'md:pr-8 md:text-right' : 'md:order-2 md:pl-8'}>
                  <span className="inline-block rounded-full border border-gold-400/50 bg-gold-100/80 px-3 py-1 text-xs font-semibold text-maroon-900">
                    {item.date[locale]}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-maroon-900">
                    {item.title[locale]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-espresso-muted sm:text-base">
                    {item.description[locale]}
                  </p>
                </div>

                <div className={isEven ? 'md:pl-8' : 'md:order-1 md:pr-8'}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold-400/50 shadow-royal">
                    <Image
                      src={item.image}
                      alt={item.title[locale]}
                      fill
                      sizes="(max-width: 768px) 100vw, 45vw"
                      className="object-cover transition duration-500 hover:scale-105"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
