import { WEDDING_CONFIG, type WeddingEvent } from '@/config/wedding';

function toIcsTimestamp(dateISO: string, time24: string): string {
  // Convert IST (+05:30) date+time to UTC YYYYMMDDTHHMMSSZ
  const istDate = new Date(`${dateISO}T${time24}:00+05:30`);
  const iso = istDate.toISOString();
  return iso.replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeIcsText(input: string): string {
  return input.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

export function generateEventIcs(event: WeddingEvent): string {
  const start = toIcsTimestamp(event.dateISO, event.startTime);
  const end = toIcsTimestamp(event.dateISO, event.endTime);
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const summary = `${WEDDING_CONFIG.couple.bride.firstName.en} & ${WEDDING_CONFIG.couple.groom.firstName.en} — ${event.title.en}`;
  const location = `${event.venueName.en}, ${event.venueAddress.en}`;
  const description = `${event.description.en}\nDress Code: ${event.dressCode.en}\nHashtag: ${WEDDING_CONFIG.couple.hashtag}`;

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Royal Indian Wedding//Ananya & Rohan//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${event.id}-ananya-rohan-2027@royalwedding.in`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `LOCATION:${escapeIcsText(location)}`,
    `GEO:${event.lat};${event.lng}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}
