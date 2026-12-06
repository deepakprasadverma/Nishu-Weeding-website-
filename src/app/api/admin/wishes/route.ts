import { NextResponse } from 'next/server';
import { z } from 'zod';
import { isAdminAuthenticated } from '@/lib/auth';
import { db } from '@/lib/db';

const moderateSchema = z.object({
  id: z.string().min(1),
  approved: z.boolean(),
});

export async function GET() {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const wishes = await db.listWishes({ approvedOnly: false });
  return NextResponse.json({ wishes });
}

export async function PATCH(request: Request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = moderateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid moderation payload.' }, { status: 400 });
    }

    const wish = await db.approveWish(parsed.data.id, parsed.data.approved);
    return NextResponse.json({ wish });
  } catch (error) {
    console.error('Admin wish PATCH error:', error);
    return NextResponse.json({ error: 'Failed to update wish.' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const url = new URL(request.url);
  const id = url.searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Wish ID is required.' }, { status: 400 });
  }

  try {
    await db.deleteWish(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Admin wish DELETE error:', error);
    return NextResponse.json({ error: 'Failed to delete wish.' }, { status: 500 });
  }
}
