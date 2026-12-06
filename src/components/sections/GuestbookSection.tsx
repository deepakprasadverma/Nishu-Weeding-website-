'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, Quote, Send } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { WishRecord } from '@/lib/db/types';
import { FloralDivider } from '@/components/motifs/FloralDivider';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input, Textarea } from '@/components/ui/input';

export function GuestbookSection({ initialWishes }: { initialWishes: WishRecord[] }) {
  const t = useTranslations('guestbook');
  const [wishes] = useState<WishRecord[]>(initialWishes);
  const [activeIndex, setActiveIndex] = useState(0);

  const [guestName, setGuestName] = useState('');
  const [relation, setRelation] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePrev = () => {
    if (wishes.length === 0) return;
    setActiveIndex((prev) => (prev - 1 + wishes.length) % wishes.length);
  };

  const handleNext = () => {
    if (wishes.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % wishes.length);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmittedNotice(false);
    setSubmitting(true);

    try {
      const res = await fetch('/api/wishes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ guestName, relation, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not send blessing.');
        return;
      }
      setGuestName('');
      setRelation('');
      setMessage('');
      setSubmittedNotice(true);
    } catch {
      setError('Network error while sending wish.');
    } finally {
      setSubmitting(false);
    }
  };

  const currentWish = wishes[activeIndex];

  return (
    <section id="guestbook" className="bg-ivory-200/60 px-4 py-16 sm:px-6 sm:py-24">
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

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Carousel */}
          <Card className="flex flex-col justify-between bg-maroon-royal text-ivory-50 lg:col-span-6">
            <CardContent className="flex h-full flex-col justify-between p-7 sm:p-9">
              <Quote className="h-9 w-9 text-gold-300/70" />

              {currentWish ? (
                <div className="my-6 space-y-4">
                  <p className="font-serif text-xl italic leading-relaxed text-ivory-50 sm:text-2xl">
                    “{currentWish.message}”
                  </p>
                  <div>
                    <p className="font-display text-lg font-semibold text-gold-200">
                      {currentWish.guestName}
                    </p>
                    {currentWish.relation && (
                      <p className="text-xs uppercase tracking-widest text-ivory-200/80">
                        {currentWish.relation}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <p className="my-10 text-center font-serif text-lg text-gold-200">
                  {t('emptyWishes')}
                </p>
              )}

              {wishes.length > 1 && (
                <div className="flex items-center justify-between border-t border-gold-400/25 pt-4">
                  <span className="text-xs text-gold-200/80">
                    {activeIndex + 1} / {wishes.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous wish"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/50 text-gold-200 transition hover:bg-gold-500/20"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next wish"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/50 text-gold-200 transition hover:bg-gold-500/20"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Form */}
          <Card className="lg:col-span-6">
            <CardContent className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-4" data-testid="wish-form">
                <div>
                  <label htmlFor="wish-name" className="text-sm font-semibold text-maroon-900">
                    {t('nameLabel')}
                  </label>
                  <Input
                    id="wish-name"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder={t('namePlaceholder')}
                    className="mt-1.5"
                  />
                </div>

                <div>
                  <label htmlFor="wish-relation" className="text-sm font-semibold text-maroon-900">
                    {t('relationLabel')}
                  </label>
                  <Input
                    id="wish-relation"
                    value={relation}
                    onChange={(e) => setRelation(e.target.value)}
                    placeholder={t('relationPlaceholder')}
                    className="mt-1.5"
                  />
                </div>

                <div>
                  <label htmlFor="wish-message" className="text-sm font-semibold text-maroon-900">
                    {t('messageLabel')}
                  </label>
                  <Textarea
                    id="wish-message"
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t('messagePlaceholder')}
                    className="mt-1.5"
                  />
                </div>

                {error && (
                  <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-800">
                    {error}
                  </p>
                )}

                {submittedNotice && (
                  <p
                    role="status"
                    data-testid="wish-submitted-notice"
                    className="flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2.5 text-xs font-medium text-emerald-900"
                  >
                    <Heart className="h-4 w-4 shrink-0 text-emerald-700" />
                    {t('pendingNotice')}
                  </p>
                )}

                <Button type="submit" variant="gold" disabled={submitting} className="w-full">
                  <Send className="h-4 w-4" />
                  {submitting ? t('sending') : t('submit')}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
