import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { db } from '@/lib/db';
import { escapeCsvCell } from '@/lib/utils';

export async function GET() {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const guests = await db.listGuests();
  const headers = [
    'Name',
    'Family Title',
    'Slug',
    'Phone',
    'Max Seats',
    'Invited Events',
    'RSVP Status',
    'Confirmed Guests',
    'Attending Events',
    'Meal Preference',
    'Guest Message',
    'Notes',
  ];

  const rows = guests.map((g) => [
    escapeCsvCell(g.name),
    escapeCsvCell(g.familyTitle),
    escapeCsvCell(g.slug),
    escapeCsvCell(g.phone),
    escapeCsvCell(g.maxGuests),
    escapeCsvCell(g.invitedEvents.join(' | ')),
    escapeCsvCell(g.rsvp?.status ?? 'PENDING'),
    escapeCsvCell(g.rsvp?.guestCount ?? 0),
    escapeCsvCell(g.rsvp?.attendingEvents.join(' | ') ?? ''),
    escapeCsvCell(g.rsvp?.mealPreference ?? ''),
    escapeCsvCell(g.rsvp?.message ?? ''),
    escapeCsvCell(g.notes),
  ]);

  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');

  return new NextResponse(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="wedding-rsvps.csv"',
    },
  });
}
