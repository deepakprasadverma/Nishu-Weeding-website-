'use client';

import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { WEDDING_CONFIG } from '@/config/wedding';
import { buildWhatsAppUrl } from '@/lib/utils';
import { FloralDivider } from '@/components/motifs/FloralDivider';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export function FaqAndContactSection() {
  const t = useTranslations('faq');
  const locale = useLocale() as 'en' | 'hi';

  return (
    <section id="faq" className="bg-ivory-100 px-4 py-16 sm:px-6 sm:py-24">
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

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <CardContent className="p-6 sm:p-8">
              <Accordion type="single" collapsible defaultValue="faq-0">
                {WEDDING_CONFIG.faqs.map((item, idx) => (
                  <AccordionItem key={idx} value={`faq-${idx}`}>
                    <AccordionTrigger>{item.question[locale]}</AccordionTrigger>
                    <AccordionContent>{item.answer[locale]}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          <div className="space-y-4 lg:col-span-5">
            <h3 className="font-display text-2xl font-bold text-maroon-900">
              {t('contactTitle')}
            </h3>
            {WEDDING_CONFIG.contacts.map((person) => (
              <Card key={person.phone}>
                <CardContent className="p-5">
                  <p className="font-display text-lg font-bold text-maroon-900">
                    {person.name[locale]}
                  </p>
                  <p className="text-xs font-medium uppercase tracking-wider text-gold-700">
                    {person.role[locale]}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Button asChild size="sm" variant="outline">
                      <a href={`tel:${person.phone.replace(/\s+/g, '')}`}>
                        <Phone className="h-3.5 w-3.5" />
                        {t('call')}
                      </a>
                    </Button>
                    <Button asChild size="sm" variant="default">
                      <a
                        href={buildWhatsAppUrl(
                          person.whatsapp,
                          `Namaste! Query regarding ${WEDDING_CONFIG.couple.bride.firstName.en} & ${WEDDING_CONFIG.couple.groom.firstName.en}'s wedding.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        {t('whatsapp')}
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
