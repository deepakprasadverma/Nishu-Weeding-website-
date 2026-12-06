import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { WEDDING_CONFIG } from '@/config/wedding';
import { db } from '@/lib/db';
import { InvitationShell } from '@/components/InvitationShell';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const guest = await db.getGuestBySlug(params.slug);
  if (!guest) {
    return { title: WEDDING_CONFIG.seo.title };
  }

  const displayName = guest.familyTitle || guest.name;
  return {
    title: `${displayName} — You're Invited! | ${WEDDING_CONFIG.couple.bride.firstName.en} & ${WEDDING_CONFIG.couple.groom.firstName.en}`,
    description: `Dear ${displayName}, join us at ${WEDDING_CONFIG.venue.name.en}, Jaipur on ${WEDDING_CONFIG.weddingDate.display.en}.`,
    openGraph: {
      title: `Royal Wedding Invitation for ${displayName}`,
      description: WEDDING_CONFIG.seo.description,
      images: [WEDDING_CONFIG.seo.ogImage],
    },
  };
}

export default async function PersonalizedInvitePage({
  params,
}: {
  params: { slug: string };
}) {
  const [guest, wishes, settings] = await Promise.all([
    db.getGuestBySlug(params.slug),
    db.listWishes({ approvedOnly: true }),
    db.getSiteSettings(),
  ]);

  if (!guest) {
    notFound();
  }

  return <InvitationShell guest={guest} wishes={wishes} settings={settings} />;
}
