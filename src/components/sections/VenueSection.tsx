'use client';

import React from 'react';
import { CarFront, ExternalLink, MapPin, Sun } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { WEDDING_CONFIG } from '@/config/wedding';
import { FloralDivider } from '@/components/motifs/FloralDivider';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export function VenueSection() {
  const t = useTranslations('venue');
  const locale = useLocale() as 'en' | 'hi';
  const { venue } = WEDDING_CONFIG;

  const mapEmbedUrl = `https://maps.google.com/maps?q=${venue.lat},${venue.lng}&z=14&output=embed`;

  return (
    <section id="venue" className="bg-ivory-100 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-700">
            {t('eyebrow')}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-maroon-900 sm:text-5xl">
            {t('title')}
          </h2>
          <FloralDivider className="my-3" />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded-3xl border border-gold-400/50 bg-ivory-200 shadow-royal lg:col-span-7">
            <iframe
              title={venue.name[locale]}
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[320px] w-full border-0 sm:h-[400px]"
            />
          </div>

          <Card className="flex flex-col justify-between lg:col-span-5">
            <CardContent className="space-y-6 p-6 sm:p-8">
              <div>
                <h3 className="font-display text-2xl font-bold text-maroon-900">
                  {venue.name[locale]}
                </h3>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-600" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-maroon-800">
                    {t('addressLabel')}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-espresso-muted">
                    {venue.address[locale]}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CarFront className="mt-1 h-5 w-5 shrink-0 text-gold-600" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-maroon-800">
                    {t('parkingLabel')}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-espresso-muted">
                    {venue.parkingInfo[locale]}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Sun className="mt-1 h-5 w-5 shrink-0 text-gold-600" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-maroon-800">
                    {t('weatherLabel')}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-espresso-muted">
                    {venue.travelTips[locale]}
                  </p>
                </div>
              </div>

              <Button asChild variant="gold" className="w-full">
                <a href={venue.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" />
                  {t('openMaps')}
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
