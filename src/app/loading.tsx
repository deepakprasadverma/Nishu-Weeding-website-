import { Mandala } from '@/components/motifs/Mandala';
import { WEDDING_CONFIG } from '@/config/wedding';

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ivory-silk px-4 text-center">
      <div className="relative flex items-center justify-center">
        <Mandala animate className="h-36 w-36 text-gold-500/50" />
        <span className="absolute font-display text-2xl font-bold text-maroon-800">
          {WEDDING_CONFIG.couple.monogram}
        </span>
      </div>
      <div className="mt-6 h-2 w-48 overflow-hidden rounded-full bg-ivory-300">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-gold-foil" />
      </div>
    </div>
  );
}
