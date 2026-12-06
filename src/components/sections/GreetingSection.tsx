'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, Users } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { WEDDING_CONFIG } from '@/config/wedding';
import type { GuestRecord } from '@/lib/db/types';
import { PaisleyCorner } from '@/components/motifs/PaisleyCorner';
import { FloralDivider } from '@/components/motifs/FloralDivider';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function GreetingSection({ guest }: { guest: GuestRecord | null }) {
  const t = useTranslations('greeting');
  const locale = useLocale() as 'en' | 'hi';
  const prefersReduced = useReducedMotion();

  const invitedEventObjects = guest
    ? WEDDING_CONFIG.events.filter((e) => guest.invitedEvents.includes(e.id))
    : WEDDING_CONFIG.events;

  return (
    <section id="greeting" className="relative bg-ivory-silk px-4 py-16 sm:px-6 sm:py-20">
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-3xl rounded-3xl border border-gold-400/60 bg-ivory-50/95 p-7 text-center shadow-royal sm:p-12"
      >
        <PaisleyCorner position="top-left" className="absolute left-3 top-3" />
        <PaisleyCorner position="top-right" className="absolute right-3 top-3" />
        <PaisleyCorner position="bottom-left" className="absolute bottom-3 left-3" />
        <PaisleyCorner position="bottom-right" className="absolute bottom-3 right-3" />

        <Badge className="mx-auto gap-1.5" data-testid="greeting-badge">
          <Sparkles className="h-3.5 w-3.5 text-gold-600" />
          {t('badge')}
        </Badge>

        <h2
          data-testid="personalized-greeting"
          className="mt-5 font-display text-3xl font-bold text-maroon-900 sm:text-4xl"
        >
          {guest ? `${t('dear')} ${guest.familyTitle || guest.name}` : t('generalGuest')}
        </h2>

        {guest && guest.familyTitle && (
          <p className="mt-1 font-serif text-lg text-maroon-700">{guest.name}</p>
        )}

        <FloralDivider className="my-3" />

        <p className="mx-auto max-w-2xl text-base leading-relaxed text-espresso-muted">
          {guest ? t('personalMessage') : t('generalMessage')}
        </p>

        {guest && (
          <div className="mt-6 flex flex-col items-center gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/50 bg-gold-50 px-5 py-2 text-sm font-semibold text-maroon-900">
              <Users className="h-4 w-4 text-gold-600" />
              <span>
                {t('seatsAllocated')}: {guest.maxGuests}{' '}
                {guest.maxGuests === 1 ? t('seatSingular') : t('seatPlural')}
              </span>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-espresso-muted">
                {t('invitedTo')}
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {invitedEventObjects.map((ev) => (
                  <Badge key={ev.id} variant="maroon">
                    {ev.title[locale]}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        )}

        <Button asChild className="mt-7" variant="gold" size="lg">
          <a href="#rsvp">{guest?.rsvp ? t('editRsvp') : t('rsvpNow')}</a>
        </Button>
      </motion.div>
    </section>
  );
}
