'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, CheckCircle2, HeartHandshake, MessageCircle, Sparkles, Utensils } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { WEDDING_CONFIG, type EventId } from '@/config/wedding';
import type { GuestRecord, MealPreference, RsvpRecord, RsvpStatus } from '@/lib/db/types';
import { buildWhatsAppUrl } from '@/lib/utils';
import { FloralDivider } from '@/components/motifs/FloralDivider';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/input';

export function RsvpSection({ guest }: { guest: GuestRecord | null }) {
  const t = useTranslations('rsvp');
  const locale = useLocale() as 'en' | 'hi';
  const prefersReduced = useReducedMotion();

  const [savedRsvp, setSavedRsvp] = useState<RsvpRecord | null>(guest?.rsvp ?? null);
  const [isEditing, setIsEditing] = useState<boolean>(!guest?.rsvp);

  const [status, setStatus] = useState<RsvpStatus>(guest?.rsvp?.status ?? 'CONFIRMED');
  const [attendingEvents, setAttendingEvents] = useState<EventId[]>(
    guest?.rsvp?.attendingEvents?.length
      ? guest.rsvp.attendingEvents
      : guest?.invitedEvents ?? []
  );
  const [guestCount, setGuestCount] = useState<number>(
    guest?.rsvp?.guestCount && guest.rsvp.guestCount > 0
      ? Math.min(guest.rsvp.guestCount, guest?.maxGuests ?? 2)
      : guest?.maxGuests ?? 1
  );
  const [mealPreference, setMealPreference] = useState<MealPreference>(
    guest?.rsvp?.mealPreference ?? 'VEG'
  );
  const [message, setMessage] = useState<string>(guest?.rsvp?.message ?? '');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const invitedEventObjects = guest
    ? WEDDING_CONFIG.events.filter((ev) => guest.invitedEvents.includes(ev.id))
    : WEDDING_CONFIG.events;

  const toggleEvent = (id: EventId) => {
    setAttendingEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guest) return;
    setError(null);

    if (status === 'CONFIRMED' && attendingEvents.length === 0) {
      setError(t('selectAtLeastOneEvent'));
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug: guest.slug,
          status,
          attendingEvents: status === 'CONFIRMED' ? attendingEvents : [],
          guestCount: status === 'CONFIRMED' ? guestCount : 0,
          mealPreference,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unable to save RSVP.');
        return;
      }
      setSavedRsvp(data.rsvp);
      setIsEditing(false);
    } catch {
      setError('Network error while saving your RSVP. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const primaryHost = WEDDING_CONFIG.contacts[0];
  const whatsappRsvpUrl = buildWhatsAppUrl(
    primaryHost.whatsapp,
    `Namaste! We would love to RSVP for ${WEDDING_CONFIG.couple.bride.firstName.en} & ${WEDDING_CONFIG.couple.groom.firstName.en}'s wedding.`
  );

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden bg-maroon-royal px-4 py-16 text-ivory-50 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-300">
            {t('eyebrow')}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ivory-50 sm:text-5xl">
            {t('title')}
          </h2>
          <FloralDivider className="my-3" />
          <p className="mx-auto max-w-xl text-sm text-ivory-200/90 sm:text-base">
            {t('subtitle')}
          </p>
        </div>

        <Card className="mt-10 border-gold-400/70 bg-ivory-50 text-espresso">
          <CardContent className="p-6 sm:p-10">
            {!guest ? (
              <div className="space-y-5 text-center">
                <HeartHandshake className="mx-auto h-12 w-12 text-maroon-800" />
                <p className="mx-auto max-w-lg text-sm leading-relaxed text-espresso-muted sm:text-base">
                  {t('generalNote')}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Button asChild variant="gold" size="lg">
                    <a href={whatsappRsvpUrl} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="h-4 w-4" />
                      RSVP via WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            ) : !isEditing && savedRsvp ? (
              <motion.div
                initial={prefersReduced ? false : { scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                data-testid="rsvp-confirmation"
                className="space-y-5 py-4 text-center"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-9 w-9" />
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-maroon-900 sm:text-3xl">
                    {savedRsvp.status === 'CONFIRMED' ? t('confirmedTitle') : t('declinedTitle')}
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-espresso-muted">
                    {savedRsvp.status === 'CONFIRMED'
                      ? t('confirmedSubtitle')
                      : t('declinedSubtitle')}
                  </p>
                </div>

                {savedRsvp.status === 'CONFIRMED' && (
                  <div className="mx-auto max-w-md rounded-2xl border border-gold-300 bg-ivory-100 p-4 text-left text-sm">
                    <div className="flex justify-between py-1">
                      <span className="text-espresso-muted">{t('guestCount')}:</span>
                      <span className="font-semibold text-maroon-900">
                        {savedRsvp.guestCount} / {guest.maxGuests}
                      </span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-espresso-muted">{t('mealPreference')}:</span>
                      <span className="font-semibold text-maroon-900">
                        {t(`meals.${savedRsvp.mealPreference}`)}
                      </span>
                    </div>
                    <div className="pt-2">
                      <span className="text-espresso-muted">{t('selectEvents')}:</span>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {savedRsvp.attendingEvents.map((evId) => {
                          const ev = WEDDING_CONFIG.events.find((e) => e.id === evId);
                          return (
                            <span
                              key={evId}
                              className="rounded-full bg-maroon-800 px-2.5 py-0.5 text-xs font-medium text-ivory-50"
                            >
                              {ev?.title[locale] ?? evId}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                <Button
                  type="button"
                  variant="outline"
                  data-testid="edit-rsvp-btn"
                  onClick={() => setIsEditing(true)}
                >
                  {t('editAgain')}
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" data-testid="rsvp-form">
                <div className="rounded-2xl border border-gold-300/60 bg-gold-50/80 px-4 py-3 text-sm text-maroon-900">
                  <strong>{guest.familyTitle || guest.name}</strong> · {t('maxAllowed')}:{' '}
                  <strong>{guest.maxGuests}</strong>
                </div>

                {/* Attending choice */}
                <div>
                  <label className="block text-sm font-semibold text-maroon-900">
                    {t('attendingQuestion')}
                  </label>
                  <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      data-testid="rsvp-accept-btn"
                      onClick={() => setStatus('CONFIRMED')}
                      className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-3.5 text-sm font-semibold transition ${
                        status === 'CONFIRMED'
                          ? 'border-maroon-800 bg-maroon-800 text-ivory-50 shadow-royal'
                          : 'border-gold-300 bg-white text-espresso hover:bg-gold-50'
                      }`}
                    >
                      <Sparkles className="h-4 w-4" />
                      {t('attendingYes')}
                    </button>
                    <button
                      type="button"
                      data-testid="rsvp-decline-btn"
                      onClick={() => setStatus('DECLINED')}
                      className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-3.5 text-sm font-semibold transition ${
                        status === 'DECLINED'
                          ? 'border-espresso bg-espresso text-ivory-50'
                          : 'border-gold-300 bg-white text-espresso hover:bg-ivory-200'
                      }`}
                    >
                      {t('attendingNo')}
                    </button>
                  </div>
                </div>

                {status === 'CONFIRMED' && (
                  <>
                    {/* Events */}
                    <div>
                      <label className="block text-sm font-semibold text-maroon-900">
                        {t('selectEvents')}
                      </label>
                      <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {invitedEventObjects.map((ev) => {
                          const selected = attendingEvents.includes(ev.id);
                          return (
                            <button
                              key={ev.id}
                              type="button"
                              data-testid={`rsvp-event-${ev.id}`}
                              onClick={() => toggleEvent(ev.id)}
                              className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition ${
                                selected
                                  ? 'border-maroon-700 bg-maroon-50/90 font-semibold text-maroon-900'
                                  : 'border-gold-300/70 bg-white text-espresso-muted hover:bg-gold-50/50'
                              }`}
                            >
                              <div>
                                <p>{ev.title[locale]}</p>
                                <p className="text-xs font-normal opacity-80">
                                  {ev.displayDate[locale]}
                                </p>
                              </div>
                              <span
                                className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                                  selected
                                    ? 'border-maroon-800 bg-maroon-800 text-white'
                                    : 'border-gold-400 bg-white'
                                }`}
                              >
                                {selected && <Check className="h-3 w-3" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Guest Count & Meal */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="rsvp-guest-count"
                          className="block text-sm font-semibold text-maroon-900"
                        >
                          {t('guestCount')}
                        </label>
                        <select
                          id="rsvp-guest-count"
                          data-testid="rsvp-guest-count"
                          value={guestCount}
                          onChange={(e) => setGuestCount(Number(e.target.value))}
                          className="mt-2 h-11 w-full rounded-xl border border-gold-300/80 bg-white px-4 text-sm text-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
                        >
                          {Array.from({ length: guest.maxGuests }, (_, i) => i + 1).map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? 'Guest' : 'Guests'}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="rsvp-meal"
                          className="flex items-center gap-1.5 text-sm font-semibold text-maroon-900"
                        >
                          <Utensils className="h-4 w-4 text-gold-600" />
                          {t('mealPreference')}
                        </label>
                        <select
                          id="rsvp-meal"
                          data-testid="rsvp-meal"
                          value={mealPreference}
                          onChange={(e) => setMealPreference(e.target.value as MealPreference)}
                          className="mt-2 h-11 w-full rounded-xl border border-gold-300/80 bg-white px-4 text-sm text-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
                        >
                          <option value="VEG">{t('meals.VEG')}</option>
                          <option value="JAIN">{t('meals.JAIN')}</option>
                          <option value="NON_VEG">{t('meals.NON_VEG')}</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label
                    htmlFor="rsvp-message"
                    className="block text-sm font-semibold text-maroon-900"
                  >
                    {t('messageLabel')}
                  </label>
                  <Textarea
                    id="rsvp-message"
                    data-testid="rsvp-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t('messagePlaceholder')}
                    className="mt-2"
                  />
                </div>

                {error && (
                  <p role="alert" className="rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-800">
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  variant="gold"
                  size="lg"
                  disabled={submitting}
                  data-testid="rsvp-submit-btn"
                  className="w-full"
                >
                  {submitting
                    ? t('submitting')
                    : savedRsvp
                      ? t('updateButton')
                      : t('submitButton')}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
