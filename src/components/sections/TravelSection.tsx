'use client';

import React from 'react';
import { CarTaxiFront, MapPin, Phone, Plane, TrainFront } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { WEDDING_CONFIG } from '@/config/wedding';
import { FloralDivider } from '@/components/motifs/FloralDivider';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export function TravelSection() {
  const t = useTranslations('travel');
  const locale = useLocale() as 'en' | 'hi';
  const { stayAndTravel } = WEDDING_CONFIG;

  return (
    <section id="travel" className="bg-ivory-100 px-4 py-16 sm:px-6 sm:py-24">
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

        {/* Transit Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          <Card>
            <CardContent className="flex items-start gap-4 p-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-maroon-800 text-gold-200">
                <Plane className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                  {t('airport')}
                </p>
                <p className="mt-1 font-serif text-lg font-bold text-maroon-900">
                  {stayAndTravel.airport.name[locale]}
                </p>
                <p className="mt-1 text-sm text-espresso-muted">
                  {stayAndTravel.airport.distance[locale]}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-start gap-4 p-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-maroon-800 text-gold-200">
                <TrainFront className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                  {t('railway')}
                </p>
                <p className="mt-1 font-serif text-lg font-bold text-maroon-900">
                  {stayAndTravel.railway.name[locale]}
                </p>
                <p className="mt-1 text-sm text-espresso-muted">
                  {stayAndTravel.railway.distance[locale]}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-start gap-4 p-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-maroon-800 text-gold-200">
                <CarTaxiFront className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                  {t('chauffeur')}
                </p>
                <p className="mt-1 font-serif text-lg font-bold text-maroon-900">
                  {stayAndTravel.cabDesk.coordinator[locale]}
                </p>
                <a
                  href={`tel:${stayAndTravel.cabDesk.phone.replace(/\s+/g, '')}`}
                  className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-maroon-700 hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {stayAndTravel.cabDesk.phone}
                </a>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Hotels */}
        <h3 className="mt-12 text-center font-display text-2xl font-bold text-maroon-900">
          {t('hotelsTitle')}
        </h3>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {stayAndTravel.hotels.map((hotel) => (
            <Card key={hotel.name} className="flex flex-col justify-between">
              <CardContent className="space-y-3 p-6">
                <Badge>{hotel.tier[locale]}</Badge>
                <h4 className="font-display text-xl font-bold text-maroon-900">{hotel.name}</h4>
                <p className="text-xs font-medium text-maroon-700">{hotel.distance[locale]}</p>
                <p className="text-sm leading-relaxed text-espresso-muted">
                  {hotel.notes[locale]}
                </p>
                {hotel.bookingCode && (
                  <p className="rounded-xl bg-gold-50 px-3 py-1.5 text-xs font-semibold text-maroon-900">
                    {t('bookingCode')}: <span className="font-mono">{hotel.bookingCode}</span>
                  </p>
                )}
              </CardContent>
              <div className="grid grid-cols-2 gap-2 px-6 pb-6">
                <Button asChild size="sm" variant="outline">
                  <a href={`tel:${hotel.phone.replace(/\s+/g, '')}`}>
                    <Phone className="h-3.5 w-3.5" />
                    {t('callHotel')}
                  </a>
                </Button>
                <Button asChild size="sm" variant="default">
                  <a href={hotel.mapUrl} target="_blank" rel="noopener noreferrer">
                    <MapPin className="h-3.5 w-3.5" />
                    {t('viewMap')}
                  </a>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
