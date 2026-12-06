import { NextResponse } from 'next/server';
import { WEDDING_CONFIG } from '@/config/wedding';
import { generateEventIcs } from '@/lib/ics';

export async function GET(
  _request: Request,
  context: { params: { eventId: string } }
) {
  const event = WEDDING_CONFIG.events.find((e) => e.id === context.params.eventId);
  if (!event) {
    return NextResponse.json({ error: 'Event not found' }, { status: 404 });
  }

  const icsContent = generateEventIcs(event);
  return new NextResponse(icsContent, {
    status: 200,
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="ananya-rohan-${event.id}.ics"`,
    },
  });
}
