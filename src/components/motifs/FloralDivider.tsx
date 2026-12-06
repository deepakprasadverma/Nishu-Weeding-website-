import React from 'react';
import { cn } from '@/lib/utils';

export function FloralDivider({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center justify-center gap-3 py-2', className)} aria-hidden="true">
      <span className="h-[1px] w-14 bg-gradient-to-r from-transparent to-gold-400 sm:w-24" />
      <svg className="h-6 w-12 text-gold-500" viewBox="0 0 64 32" fill="none">
        <path
          d="M32 4C34.5 10 38 13.5 44 16C38 18.5 34.5 22 32 28C29.5 22 26 18.5 20 16C26 13.5 29.5 10 32 4Z"
          fill="currentColor"
          fillOpacity="0.22"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="32" cy="16" r="2.5" fill="currentColor" />
        <path d="M4 16H17M47 16H60" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        <circle cx="12" cy="16" r="1.5" fill="currentColor" />
        <circle cx="52" cy="16" r="1.5" fill="currentColor" />
      </svg>
      <span className="h-[1px] w-14 bg-gradient-to-l from-transparent to-gold-400 sm:w-24" />
    </div>
  );
}
