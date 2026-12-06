'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import QRCode from 'qrcode';
import { Check, Copy, Gift } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { WEDDING_CONFIG } from '@/config/wedding';
import { FloralDivider } from '@/components/motifs/FloralDivider';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export function ShagunSection() {
  const t = useTranslations('shagun');
  const locale = useLocale() as 'en' | 'hi';
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const upiUri = `upi://pay?pa=${encodeURIComponent(
    WEDDING_CONFIG.shagun.upiId
  )}&pn=${encodeURIComponent(WEDDING_CONFIG.shagun.accountName)}&cu=INR`;

  useEffect(() => {
    QRCode.toDataURL(upiUri, {
      width: 240,
      margin: 2,
      color: { dark: '#5B1422', light: '#FFFDF9' },
    })
      .then(setQrDataUrl)
      .catch(() => {});
  }, [upiUri]);

  const handleCopy = async () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(WEDDING_CONFIG.shagun.upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section id="shagun" className="bg-ivory-100 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-700">
          {t('eyebrow')}
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold text-maroon-900 sm:text-4xl">
          {t('title')}
        </h2>
        <FloralDivider className="my-3" />

        <Card className="mt-8 border-gold-400/60">
          <CardContent className="flex flex-col items-center gap-5 p-6 sm:p-8">
            <Gift className="h-9 w-9 text-maroon-800" />
            <p className="text-sm leading-relaxed text-espresso-muted">
              {WEDDING_CONFIG.shagun.note[locale]}
            </p>

            {qrDataUrl && (
              <div className="rounded-2xl border-2 border-gold-400 bg-white p-3 shadow-gold">
                <Image
                  src={qrDataUrl}
                  alt={`UPI QR for ${WEDDING_CONFIG.shagun.upiId}`}
                  width={192}
                  height={192}
                  unoptimized
                />
              </div>
            )}

            <p className="text-xs font-medium text-espresso-muted">{t('scanHint')}</p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <code className="rounded-full border border-gold-300 bg-gold-50 px-4 py-2 text-xs font-semibold text-maroon-900">
                {WEDDING_CONFIG.shagun.upiId}
              </code>
              <Button type="button" size="sm" variant="outline" onClick={handleCopy}>
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? t('upiCopied') : t('copyUpi')}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
