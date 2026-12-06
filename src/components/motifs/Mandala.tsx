import React from 'react';
import { cn } from '@/lib/utils';

interface MandalaProps {
  className?: string;
  animate?: boolean;
}

export function Mandala({ className, animate = false }: MandalaProps) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className={cn(
        'pointer-events-none select-none',
        animate && 'motion-safe:animate-spin-slow',
        className
      )}
    >
      <g stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.65">
        <circle cx="120" cy="120" r="112" strokeDasharray="3 4" />
        <circle cx="120" cy="120" r="96" />
        <circle cx="120" cy="120" r="72" strokeDasharray="2 3" />
        <circle cx="120" cy="120" r="48" />
        <circle cx="120" cy="120" r="20" />
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i * 360) / 16;
          return (
            <g key={i} transform={`rotate(${angle} 120 120)`}>
              <path d="M120 24 C128 48, 128 72, 120 96 C112 72, 112 48, 120 24 Z" />
              <path d="M120 48 C126 62, 126 78, 120 92 C114 78, 114 62, 120 48 Z" />
              <circle cx="120" cy="15" r="2.2" fill="currentColor" />
            </g>
          );
        })}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * 360) / 8 + 22.5;
          return (
            <g key={i} transform={`rotate(${angle} 120 120)`}>
              <path d="M120 72 Q132 96 120 120 Q108 96 120 72 Z" />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
