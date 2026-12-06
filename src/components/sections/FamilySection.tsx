'use client';

import React from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { WEDDING_CONFIG } from '@/config/wedding';
import { FloralDivider } from '@/components/motifs/FloralDivider';
import { PaisleyCorner } from '@/components/motifs/PaisleyCorner';
import { Card, CardContent } from '@/components/ui/card';

export function FamilySection() {
  const t = useTranslations('family');
  const locale = useLocale() as 'en' | 'hi';
  const { bride, groom } = WEDDING_CONFIG.couple;

  const sides = [
    { key: 'bride', label: t('brideSide'), person: bride },
    { key: 'groom', label: t('groomSide'), person: groom },
  ];

  return (
    <section id="family" className="bg-ivory-200/55 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-700">
            {t('eyebrow')}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-maroon-900 sm:text-5xl">
            {t('title')}
          </h2>
          <FloralDivider className="my-3" />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {sides.map((side) => (
            <Card key={side.key} className="relative overflow-hidden p-2">
              <PaisleyCorner position="top-left" className="absolute left-2 top-2 h-10 w-10" />
              <PaisleyCorner position="bottom-right" className="absolute bottom-2 right-2 h-10 w-10" />
              <CardContent className="p-6 text-center sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-700">
                  {side.label}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-maroon-900 sm:text-3xl">
                  {side.person.fullName[locale]}
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-widest text-maroon-700">
                  {side.person.hometown[locale]}
                </p>

                <div className="mt-5 space-y-2 border-y border-gold-300/40 py-4 text-sm text-espresso">
                  <p className="font-semibold">{side.person.parents[locale]}</p>
                  <p className="text-xs text-espresso-muted">{side.person.grandparents[locale]}</p>
                </div>

                <p className="mt-4 font-serif text-base italic leading-relaxed text-espresso-muted">
                  “{side.person.familyBlessing[locale]}”
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
