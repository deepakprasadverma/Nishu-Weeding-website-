import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wide transition-colors',
  {
    variants: {
      variant: {
        default: 'border-gold-400/50 bg-gold-100/80 text-maroon-900',
        maroon: 'border-maroon-700/30 bg-maroon-800 text-ivory-50',
        emerald: 'border-emerald-700/20 bg-emerald-50 text-emerald-900',
        muted: 'border-ivory-300 bg-ivory-200/80 text-espresso-muted',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
