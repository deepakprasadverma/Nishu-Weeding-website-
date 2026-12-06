import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { db } from '@/lib/db';
import { guestUpsertSchema } from '@/lib/validations';

export async function PATCH(
  request: Request,
  context: { params: { id: string } }
) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = guestUpsertSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid guest payload.' },
        { status: 400 }
      );
    }

    const guest = await db.updateGuest(context.params.id, parsed.data);
    return NextResponse.json({ guest });
  } catch (error) {
    console.error('Admin guest PATCH error:', error);
    return NextResponse.json({ error: 'Failed to update guest.' }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: { id: string } }
) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await db.deleteGuest(context.params.id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Admin guest DELETE error:', error);
    return NextResponse.json({ error: 'Failed to delete guest.' }, { status: 500 });
  }
}
