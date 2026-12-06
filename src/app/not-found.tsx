import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Mandala } from '@/components/motifs/Mandala';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  const t = useTranslations('notFound');

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-ivory-silk px-6 py-16 text-center">
      <Mandala className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 text-gold-400/20" />
      <Mandala className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 text-maroon-700/10" />

      <div className="relative z-10 max-w-md rounded-3xl border border-gold-300/60 bg-ivory-50/95 p-8 shadow-royal">
        <p className="font-display text-6xl font-bold text-maroon-800">404</p>
        <h1 className="mt-3 font-display text-2xl font-semibold text-maroon-900">
          {t('title')}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-espresso-muted">
          {t('description')}
        </p>
        <Button asChild className="mt-6" variant="gold">
          <Link href="/">{t('backHome')}</Link>
        </Button>
      </div>
    </main>
  );
}
