import { NextResponse } from 'next/server';
import { z } from 'zod';
import { isAdminAuthenticated } from '@/lib/auth';
import { db } from '@/lib/db';
import { EVENT_IDS, guestUpsertSchema } from '@/lib/validations';
import type { EventId } from '@/config/wedding';

const bulkImportSchema = z.object({
  guests: z.array(guestUpsertSchema).min(1).max(250),
});

export async function GET() {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const guests = await db.listGuests();
    return NextResponse.json({ guests });
  } catch (error) {
    console.error('Admin guests GET error:', error);
    return NextResponse.json({ error: 'Failed to load guests.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();

    if (Array.isArray(body?.guests)) {
      const parsed = bulkImportSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.issues[0]?.message || 'Invalid CSV guest list.' },
          { status: 400 }
        );
      }
      const created = [];
      for (const item of parsed.data.guests) {
        const events = (item.invitedEvents.length > 0 ? item.invitedEvents : [...EVENT_IDS]) as EventId[];
        const g = await db.createGuest({
          name: item.name,
          familyTitle: item.familyTitle,
          phone: item.phone,
          maxGuests: item.maxGuests,
          invitedEvents: events,
          slug: item.slug,
          notes: item.notes,
        });
        created.push(g);
      }
      return NextResponse.json({ createdCount: created.length, guests: created }, { status: 201 });
    }

    const parsed = guestUpsertSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid guest details.' },
        { status: 400 }
      );
    }

    const guest = await db.createGuest(parsed.data);
    return NextResponse.json({ guest }, { status: 201 });
  } catch (error) {
    console.error('Admin guests POST error:', error);
    return NextResponse.json({ error: 'Failed to save guest.' }, { status: 500 });
  }
}
