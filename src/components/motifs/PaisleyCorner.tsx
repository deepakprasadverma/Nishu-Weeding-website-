import React from 'react';
import { cn } from '@/lib/utils';

export function PaisleyCorner({
  className,
  position = 'top-left',
}: {
  className?: string;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}) {
  const rotateClass =
    position === 'top-right'
      ? 'scale-x-[-1]'
      : position === 'bottom-left'
        ? 'scale-y-[-1]'
        : position === 'bottom-right'
          ? 'scale-[-1]'
          : '';

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none h-12 w-12 text-gold-400/70', rotateClass, className)}
    >
      <path
        d="M6 74V26C6 14.954 14.954 6 26 6H74"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M14 58V28C14 20.268 20.268 14 28 14H58"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="3 3"
      />
      <path
        d="M22 36C22 26 30 20 38 22C42 23 44 27 40 31C37 34 31 33 30 29"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="14" cy="14" r="2.2" fill="currentColor" />
    </svg>
  );
}
