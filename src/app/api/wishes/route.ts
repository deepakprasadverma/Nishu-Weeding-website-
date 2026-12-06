import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { wishSubmissionSchema } from '@/lib/validations';

export async function GET() {
  try {
    const wishes = await db.listWishes({ approvedOnly: true });
    return NextResponse.json({ wishes });
  } catch (error) {
    console.error('Wishes GET error:', error);
    return NextResponse.json({ error: 'Failed to load wishes.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`wish:${ip}`, 8, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Please wait a moment before sending another blessing.' },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = wishSubmissionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid wish submission.' },
        { status: 400 }
      );
    }

    const wish = await db.createWish(parsed.data);
    return NextResponse.json({ wish }, { status: 201 });
  } catch (error) {
    console.error('Wishes POST error:', error);
    return NextResponse.json({ error: 'Failed to submit wish.' }, { status: 500 });
  }
}
