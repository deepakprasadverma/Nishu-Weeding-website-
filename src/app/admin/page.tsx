import React from 'react';
import type { Metadata } from 'next';
import { isAdminAuthenticated } from '@/lib/auth';
import { db } from '@/lib/db';
import { AdminDashboard } from '@/components/admin/AdminDashboard';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Host Admin Dashboard — Royal Wedding Invitation',
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authenticated = isAdminAuthenticated();

  if (!authenticated) {
    return (
      <AdminDashboard
        initialAuthenticated={false}
        initialGuests={[]}
        initialWishes={[]}
        initialSettings={null}
      />
    );
  }

  const [guests, wishes, settings] = await Promise.all([
    db.listGuests(),
    db.listWishes({ approvedOnly: false }),
    db.getSiteSettings(),
  ]);

  return (
    <AdminDashboard
      initialAuthenticated
      initialGuests={guests}
      initialWishes={wishes}
      initialSettings={settings}
    />
  );
}
