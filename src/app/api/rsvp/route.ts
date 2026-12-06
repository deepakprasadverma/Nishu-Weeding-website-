import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { rsvpSubmissionSchema } from '@/lib/validations';

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`rsvp:${ip}`, 20, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again in a minute.' },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = rsvpSubmissionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid RSVP submission.' },
        { status: 400 }
      );
    }

    const rsvp = await db.upsertRsvpBySlug(parsed.data);
    return NextResponse.json({ rsvp }, { status: 200 });
  } catch (error) {
    if (error instanceof Error && error.message === 'GUEST_NOT_FOUND') {
      return NextResponse.json({ error: 'Invitation slug not found.' }, { status: 404 });
    }
    if (error instanceof Error && error.message === 'NO_VALID_EVENTS') {
      return NextResponse.json(
        { error: 'Please select at least one invited ceremony.' },
        { status: 400 }
      );
    }
    console.error('RSVP POST error:', error);
    return NextResponse.json({ error: 'Unable to save RSVP.' }, { status: 500 });
  }
}
