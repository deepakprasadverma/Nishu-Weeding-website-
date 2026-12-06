'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { WEDDING_CONFIG } from '@/config/wedding';

export function TopNav() {
  const t = useTranslations('nav');
  const [open, setOpen] = useState(false);

  const links = [
    { href: '#story', label: t('story') },
    { href: '#events', label: t('events') },
    { href: '#venue', label: t('venue') },
    { href: '#rsvp', label: t('rsvp') },
    { href: '#gallery', label: t('gallery') },
    { href: '#travel', label: t('travel') },
    { href: '#guestbook', label: t('wishes') },
    { href: '#faq', label: t('faq') },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-gold-300/40 bg-ivory-100/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#hero"
          className="flex items-center gap-2.5 font-display text-lg font-bold tracking-wide text-maroon-900"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold-400 bg-maroon-800 text-xs font-bold text-gold-200">
            {WEDDING_CONFIG.couple.monogram}
          </span>
          <span className="hidden xs:inline sm:inline">
            {WEDDING_CONFIG.couple.hashtag}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-wider text-espresso transition hover:text-maroon-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#rsvp"
            className="rounded-full bg-maroon-800 px-4 py-1.5 text-xs font-semibold text-ivory-50 transition hover:bg-maroon-700"
          >
            {t('rsvp')}
          </a>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-300 text-maroon-900 lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="grid grid-cols-2 gap-2 border-t border-gold-300/30 bg-ivory-50 px-4 py-3 lg:hidden"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-medium text-maroon-900 hover:bg-gold-100/70"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
