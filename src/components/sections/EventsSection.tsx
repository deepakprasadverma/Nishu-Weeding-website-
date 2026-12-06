'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { CalendarPlus, Clock, MapPin, Navigation, Shirt } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { WEDDING_CONFIG, type EventId } from '@/config/wedding';
import { FloralDivider } from '@/components/motifs/FloralDivider';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export function EventsSection({ invitedEvents }: { invitedEvents?: EventId[] }) {
  const t = useTranslations('events');
  const locale = useLocale() as 'en' | 'hi';
  const prefersReduced = useReducedMotion();

  const eventsToShow =
    invitedEvents && invitedEvents.length > 0
      ? WEDDING_CONFIG.events.filter((ev) => invitedEvents.includes(ev.id))
      : WEDDING_CONFIG.events;

  return (
    <section id="events" className="bg-ivory-200/60 px-4 py-16 sm:px-6 sm:py-24">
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

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {eventsToShow.map((event, index) => (
            <motion.div
              key={event.id}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className={eventsToShow.length === 5 && index === 3 ? 'lg:col-span-1' : ''}
            >
              <Card className="flex h-full flex-col overflow-hidden border-gold-400/50 transition duration-300 hover:-translate-y-1">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title[locale]}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/75 via-transparent to-transparent" />
                  {invitedEvents && (
                    <Badge variant="maroon" className="absolute right-3 top-3 border-gold-400/60">
                      {t('invitedBadge')}
                    </Badge>
                  )}
                  <div className="absolute bottom-3 left-4 right-4 text-ivory-50">
                    <p className="text-xs font-semibold uppercase tracking-widest text-gold-200">
                      {event.displayDate[locale]}
                    </p>
                    <h3 className="font-display text-2xl font-bold">{event.title[locale]}</h3>
                  </div>
                </div>

                <CardContent className="flex flex-1 flex-col justify-between p-5">
                  <div className="space-y-3">
                    <p className="font-serif text-base italic text-maroon-700">
                      {event.subtitle[locale]}
                    </p>
                    <p className="text-sm leading-relaxed text-espresso-muted">
                      {event.description[locale]}
                    </p>

                    <div className="space-y-2 border-t border-gold-300/40 pt-3 text-xs text-espresso">
                      <div className="flex items-start gap-2">
                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                        <span>{event.displayTime[locale]}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                        <span>
                          {event.venueName[locale]}, {event.venueAddress[locale]}
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Shirt className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                        <div className="flex flex-wrap items-center gap-2">
                          <span>
                            <strong className="text-maroon-900">{t('dressCode')}:</strong>{' '}
                            {event.dressCode[locale]}
                          </span>
                          <span className="inline-flex items-center gap-1" aria-hidden="true">
                            {event.palette.map((color) => (
                              <span
                                key={color}
                                className="inline-block h-3 w-3 rounded-full border border-espresso/20"
                                style={{ backgroundColor: color }}
                              />
                            ))}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    <Button asChild size="sm" variant="outline" className="w-full px-2">
                      <a href={`/api/ics/${event.id}`}>
                        <CalendarPlus className="h-3.5 w-3.5" />
                        <span className="truncate">{t('addToCalendar')}</span>
                      </a>
                    </Button>
                    <Button asChild size="sm" variant="default" className="w-full px-2">
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${event.lat},${event.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Navigation className="h-3.5 w-3.5" />
                        <span className="truncate">{t('getDirections')}</span>
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
