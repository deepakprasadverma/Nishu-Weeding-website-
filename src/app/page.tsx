import React from 'react';
import { db } from '@/lib/db';
import { InvitationShell } from '@/components/InvitationShell';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [wishes, settings] = await Promise.all([
    db.listWishes({ approvedOnly: true }),
    db.getSiteSettings(),
  ]);

  return <InvitationShell guest={null} wishes={wishes} settings={settings} />;
}
