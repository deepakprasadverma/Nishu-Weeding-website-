import { EVENT_IDS, slugifyGuestName } from '@/lib/validations';
import { prisma } from '@/lib/prisma';
import { getSupabaseAdminClient, isSupabaseConfigured } from '@/lib/supabase/server';
import type { EventId } from '@/config/wedding';
import type {
  GuestRecord,
  MealPreference,
  RsvpRecord,
  RsvpStatus,
  SiteSettingsRecord,
  WishRecord,
} from './types';

const DEFAULT_SETTINGS: SiteSettingsRecord = {
  id: 'default',
  showGiftSection: true,
  showLiveStream: true,
  liveStreamUrl: 'https://www.youtube.com/embed/jfKfPfyJRdk',
  showMusic: true,
  showOpeningCurtain: true,
  updatedAt: new Date(0).toISOString(),
};

const FALLBACK_WISHES: WishRecord[] = [
  {
    id: 'wish-1',
    guestName: 'Meera & Rajiv Kapoor',
    relation: 'Family Friends · New Delhi',
    message:
      'May your journey together be filled with laughter, patience, and the timeless magic of Jaipur evenings. Blessings always!',
    approved: true,
    createdAt: new Date(0).toISOString(),
  },
  {
    id: 'wish-2',
    guestName: 'Nisha Mehta',
    relation: 'Bride’s Best Friend · Mumbai',
    message:
      'From late-night college talks to watching you walk down the aisle—Ananya & Rohan, you two are pure magic together!',
    approved: true,
    createdAt: new Date(0).toISOString(),
  },
  {
    id: 'wish-3',
    guestName: 'Dr. Arvind & Sunita Sharma',
    relation: 'Mama & Mami · Udaipur',
    message:
      'Sada saubhagyavati bhava! May Lord Ganesha shower endless harmony, prosperity, and joy upon your new home.',
    approved: true,
    createdAt: new Date(0).toISOString(),
  },
];

const FALLBACK_GUESTS: GuestRecord[] = [
  {
    id: 'guest-1',
    slug: 'sharma-family-udaipur',
    name: 'Dr. Arvind & Sunita Sharma',
    familyTitle: 'The Sharma Family',
    phone: '+919829010101',
    maxGuests: 4,
    invitedEvents: ['haldi', 'mehendi', 'sangeet', 'wedding', 'reception'],
    notes: 'Bride maternal uncle family — Suite 104',
    createdAt: new Date(0).toISOString(),
    updatedAt: new Date(0).toISOString(),
    rsvp: null,
  },
  {
    id: 'guest-2',
    slug: 'mehta-family-mumbai',
    name: 'Karan & Nisha Mehta',
    familyTitle: 'Mehta Family',
    phone: '+919820040404',
    maxGuests: 2,
    invitedEvents: ['haldi', 'mehendi', 'sangeet', 'wedding', 'reception'],
    notes: 'Bride college best friend',
    createdAt: new Date(0).toISOString(),
    updatedAt: new Date(0).toISOString(),
    rsvp: null,
  },
];

// In-memory fallback store used only if deployed without Supabase and without writable SQLite
const memoryStore = {
  settings: { ...DEFAULT_SETTINGS },
  guests: [...FALLBACK_GUESTS],
  wishes: [...FALLBACK_WISHES],
};

function parseEventArray(raw: unknown): EventId[] {
  let list: unknown = raw;
  if (typeof raw === 'string') {
    try {
      list = JSON.parse(raw);
    } catch {
      list = [];
    }
  }
  if (!Array.isArray(list)) return [];
  return list.filter((item): item is EventId =>
    typeof item === 'string' && (EVENT_IDS as readonly string[]).includes(item)
  );
}

function mapPrismaGuest(row: {
  id: string;
  slug: string;
  name: string;
  familyTitle: string;
  phone: string;
  maxGuests: number;
  invitedEvents: string;
  notes: string;
  createdAt: Date;
  updatedAt: Date;
  rsvp?: {
    id: string;
    guestId: string;
    status: string;
    attendingEvents: string;
    guestCount: number;
    mealPreference: string;
    message: string;
    submittedAt: Date;
    updatedAt: Date;
  } | null;
}): GuestRecord {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    familyTitle: row.familyTitle,
    phone: row.phone,
    maxGuests: row.maxGuests,
    invitedEvents: parseEventArray(row.invitedEvents),
    notes: row.notes,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
    rsvp: row.rsvp
      ? {
          id: row.rsvp.id,
          guestId: row.rsvp.guestId,
          status: row.rsvp.status as RsvpStatus,
          attendingEvents: parseEventArray(row.rsvp.attendingEvents),
          guestCount: row.rsvp.guestCount,
          mealPreference: row.rsvp.mealPreference as MealPreference,
          message: row.rsvp.message,
          submittedAt: row.rsvp.submittedAt.toISOString(),
          updatedAt: row.rsvp.updatedAt.toISOString(),
        }
      : null,
  };
}

function mapSupabaseGuest(row: Record<string, unknown>, rsvpRow?: Record<string, unknown> | null): GuestRecord {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    familyTitle: String(row.family_title ?? ''),
    phone: String(row.phone ?? ''),
    maxGuests: Number(row.max_guests ?? 2),
    invitedEvents: parseEventArray(row.invited_events),
    notes: String(row.notes ?? ''),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
    rsvp: rsvpRow
      ? {
          id: String(rsvpRow.id),
          guestId: String(rsvpRow.guest_id),
          status: String(rsvpRow.status) as RsvpStatus,
          attendingEvents: parseEventArray(rsvpRow.attending_events),
          guestCount: Number(rsvpRow.guest_count ?? 1),
          mealPreference: String(rsvpRow.meal_preference) as MealPreference,
          message: String(rsvpRow.message ?? ''),
          submittedAt: String(rsvpRow.submitted_at),
          updatedAt: String(rsvpRow.updated_at),
        }
      : null,
  };
}

export const db = {
  async getSiteSettings(): Promise<SiteSettingsRecord> {
    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdminClient();
      const { data } = await supabase.from('site_settings').select('*').eq('id', 'default').single();
      if (data) {
        return {
          id: data.id,
          showGiftSection: Boolean(data.show_gift_section),
          showLiveStream: Boolean(data.show_live_stream),
          liveStreamUrl: String(data.live_stream_url ?? ''),
          showMusic: Boolean(data.show_music),
          showOpeningCurtain: Boolean(data.show_opening_curtain),
          updatedAt: String(data.updated_at),
        };
      }
    }

    try {
      const row = await prisma.siteSetting.upsert({
        where: { id: 'default' },
        update: {},
        create: { id: 'default' },
      });

      return {
        ...row,
        updatedAt: row.updatedAt.toISOString(),
      };
    } catch {
      return memoryStore.settings;
    }
  },

  async updateSiteSettings(input: Omit<SiteSettingsRecord, 'id' | 'updatedAt'>): Promise<SiteSettingsRecord> {
    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdminClient();
      const { data, error } = await supabase
        .from('site_settings')
        .upsert({
          id: 'default',
          show_gift_section: input.showGiftSection,
          show_live_stream: input.showLiveStream,
          live_stream_url: input.liveStreamUrl,
          show_music: input.showMusic,
          show_opening_curtain: input.showOpeningCurtain,
          updated_at: new Date().toISOString(),
        })
        .select('*')
        .single();
      if (error) throw error;
      return {
        id: data.id,
        showGiftSection: Boolean(data.show_gift_section),
        showLiveStream: Boolean(data.show_live_stream),
        liveStreamUrl: String(data.live_stream_url ?? ''),
        showMusic: Boolean(data.show_music),
        showOpeningCurtain: Boolean(data.show_opening_curtain),
        updatedAt: String(data.updated_at),
      };
    }

    try {
      const row = await prisma.siteSetting.upsert({
        where: { id: 'default' },
        update: input,
        create: { id: 'default', ...input },
      });

      return {
        ...row,
        updatedAt: row.updatedAt.toISOString(),
      };
    } catch {
      memoryStore.settings = {
        id: 'default',
        ...input,
        updatedAt: new Date().toISOString(),
      };
      return memoryStore.settings;
    }
  },

  async getGuestBySlug(slug: string): Promise<GuestRecord | null> {
    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdminClient();
      const { data: guest } = await supabase.from('guests').select('*').eq('slug', slug).maybeSingle();
      if (!guest) return null;
      const { data: rsvp } = await supabase.from('rsvps').select('*').eq('guest_id', guest.id).maybeSingle();
      return mapSupabaseGuest(guest, rsvp);
    }

    try {
      const row = await prisma.guest.findUnique({
        where: { slug },
        include: { rsvp: true },
      });
      return row ? mapPrismaGuest(row) : null;
    } catch {
      return memoryStore.guests.find((g) => g.slug === slug) ?? null;
    }
  },

  async listGuests(): Promise<GuestRecord[]> {
    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdminClient();
      const [{ data: guests }, { data: rsvps }] = await Promise.all([
        supabase.from('guests').select('*').order('created_at', { ascending: false }),
        supabase.from('rsvps').select('*'),
      ]);
      const rsvpMap = new Map<string, Record<string, unknown>>();
      for (const r of rsvps ?? []) {
        rsvpMap.set(String(r.guest_id), r);
      }
      return (guests ?? []).map((g) => mapSupabaseGuest(g, rsvpMap.get(String(g.id)) ?? null));
    }

    try {
      const rows = await prisma.guest.findMany({
        include: { rsvp: true },
        orderBy: { createdAt: 'desc' },
      });
      return rows.map(mapPrismaGuest);
    } catch {
      return memoryStore.guests;
    }
  },

  async createUniqueSlug(name: string, preferredSlug?: string): Promise<string> {
    const base = preferredSlug ? slugifyGuestName(preferredSlug) : slugifyGuestName(name);
    let candidate = base;
    let attempt = 1;

    while (await this.getGuestBySlug(candidate)) {
      attempt += 1;
      candidate = `${base}-${attempt}`;
    }
    return candidate;
  },

  async createGuest(input: {
    name: string;
    familyTitle?: string;
    phone?: string;
    maxGuests: number;
    invitedEvents: EventId[];
    slug?: string;
    notes?: string;
  }): Promise<GuestRecord> {
    const slug = await this.createUniqueSlug(input.name, input.slug);

    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdminClient();
      const { data, error } = await supabase
        .from('guests')
        .insert({
          slug,
          name: input.name,
          family_title: input.familyTitle ?? '',
          phone: input.phone ?? '',
          max_guests: input.maxGuests,
          invited_events: input.invitedEvents,
          notes: input.notes ?? '',
        })
        .select('*')
        .single();
      if (error) throw error;
      return mapSupabaseGuest(data, null);
    }

    try {
      const row = await prisma.guest.create({
        data: {
          slug,
          name: input.name,
          familyTitle: input.familyTitle ?? '',
          phone: input.phone ?? '',
          maxGuests: input.maxGuests,
          invitedEvents: JSON.stringify(input.invitedEvents),
          notes: input.notes ?? '',
        },
        include: { rsvp: true },
      });
      return mapPrismaGuest(row);
    } catch {
      const now = new Date().toISOString();
      const created: GuestRecord = {
        id: `guest-${Date.now()}`,
        slug,
        name: input.name,
        familyTitle: input.familyTitle ?? '',
        phone: input.phone ?? '',
        maxGuests: input.maxGuests,
        invitedEvents: input.invitedEvents,
        notes: input.notes ?? '',
        createdAt: now,
        updatedAt: now,
        rsvp: null,
      };
      memoryStore.guests.unshift(created);
      return created;
    }
  },

  async updateGuest(
    id: string,
    input: {
      name: string;
      familyTitle?: string;
      phone?: string;
      maxGuests: number;
      invitedEvents: EventId[];
      notes?: string;
    }
  ): Promise<GuestRecord> {
    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdminClient();
      const { data, error } = await supabase
        .from('guests')
        .update({
          name: input.name,
          family_title: input.familyTitle ?? '',
          phone: input.phone ?? '',
          max_guests: input.maxGuests,
          invited_events: input.invitedEvents,
          notes: input.notes ?? '',
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select('*')
        .single();
      if (error) throw error;
      const { data: rsvp } = await supabase.from('rsvps').select('*').eq('guest_id', id).maybeSingle();
      return mapSupabaseGuest(data, rsvp);
    }

    try {
      const row = await prisma.guest.update({
        where: { id },
        data: {
          name: input.name,
          familyTitle: input.familyTitle ?? '',
          phone: input.phone ?? '',
          maxGuests: input.maxGuests,
          invitedEvents: JSON.stringify(input.invitedEvents),
          notes: input.notes ?? '',
        },
        include: { rsvp: true },
      });
      return mapPrismaGuest(row);
    } catch {
      const existing = memoryStore.guests.find((g) => g.id === id);
      if (!existing) throw new Error('GUEST_NOT_FOUND');
      Object.assign(existing, {
        ...input,
        updatedAt: new Date().toISOString(),
      });
      return existing;
    }
  },

  async deleteGuest(id: string): Promise<void> {
    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdminClient();
      const { error } = await supabase.from('guests').delete().eq('id', id);
      if (error) throw error;
      return;
    }

    try {
      await prisma.guest.delete({ where: { id } });
    } catch {
      memoryStore.guests = memoryStore.guests.filter((g) => g.id !== id);
    }
  },

  async upsertRsvpBySlug(input: {
    slug: string;
    status: RsvpStatus;
    attendingEvents: EventId[];
    guestCount: number;
    mealPreference: MealPreference;
    message: string;
  }): Promise<RsvpRecord> {
    const guest = await this.getGuestBySlug(input.slug);
    if (!guest) {
      throw new Error('GUEST_NOT_FOUND');
    }

    const clampedCount =
      input.status === 'DECLINED' ? 0 : Math.min(Math.max(input.guestCount, 1), guest.maxGuests);
    const allowedEvents =
      input.status === 'DECLINED'
        ? []
        : input.attendingEvents.filter((eventId) => guest.invitedEvents.includes(eventId));

    if (input.status === 'CONFIRMED' && allowedEvents.length === 0) {
      throw new Error('NO_VALID_EVENTS');
    }

    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdminClient();
      const { data, error } = await supabase
        .from('rsvps')
        .upsert(
          {
            guest_id: guest.id,
            status: input.status,
            attending_events: allowedEvents,
            guest_count: clampedCount,
            meal_preference: input.mealPreference,
            message: input.message,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'guest_id' }
        )
        .select('*')
        .single();
      if (error) throw error;
      return {
        id: String(data.id),
        guestId: String(data.guest_id),
        status: String(data.status) as RsvpStatus,
        attendingEvents: parseEventArray(data.attending_events),
        guestCount: Number(data.guest_count),
        mealPreference: String(data.meal_preference) as MealPreference,
        message: String(data.message ?? ''),
        submittedAt: String(data.submitted_at),
        updatedAt: String(data.updated_at),
      };
    }

    try {
      const row = await prisma.rsvp.upsert({
        where: { guestId: guest.id },
        update: {
          status: input.status,
          attendingEvents: JSON.stringify(allowedEvents),
          guestCount: clampedCount,
          mealPreference: input.mealPreference,
          message: input.message,
        },
        create: {
          guestId: guest.id,
          status: input.status,
          attendingEvents: JSON.stringify(allowedEvents),
          guestCount: clampedCount,
          mealPreference: input.mealPreference,
          message: input.message,
        },
      });

      return {
        id: row.id,
        guestId: row.guestId,
        status: row.status as RsvpStatus,
        attendingEvents: parseEventArray(row.attendingEvents),
        guestCount: row.guestCount,
        mealPreference: row.mealPreference as MealPreference,
        message: row.message,
        submittedAt: row.submittedAt.toISOString(),
        updatedAt: row.updatedAt.toISOString(),
      };
    } catch {
      const now = new Date().toISOString();
      const rsvp: RsvpRecord = {
        id: guest.rsvp?.id ?? `rsvp-${Date.now()}`,
        guestId: guest.id,
        status: input.status,
        attendingEvents: allowedEvents,
        guestCount: clampedCount,
        mealPreference: input.mealPreference,
        message: input.message,
        submittedAt: guest.rsvp?.submittedAt ?? now,
        updatedAt: now,
      };
      guest.rsvp = rsvp;
      return rsvp;
    }
  },

  async listWishes(options: { approvedOnly?: boolean } = {}): Promise<WishRecord[]> {
    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdminClient();
      let query = supabase.from('wishes').select('*').order('created_at', { ascending: false });
      if (options.approvedOnly) {
        query = query.eq('approved', true);
      }
      const { data } = await query;
      return (data ?? []).map((w) => ({
        id: String(w.id),
        guestName: String(w.guest_name),
        relation: String(w.relation ?? ''),
        message: String(w.message),
        approved: Boolean(w.approved),
        createdAt: String(w.created_at),
      }));
    }

    try {
      const rows = await prisma.wish.findMany({
        where: options.approvedOnly ? { approved: true } : undefined,
        orderBy: { createdAt: 'desc' },
      });
      return rows.map((w) => ({
        ...w,
        createdAt: w.createdAt.toISOString(),
      }));
    } catch {
      return options.approvedOnly
        ? memoryStore.wishes.filter((w) => w.approved)
        : memoryStore.wishes;
    }
  },

  async createWish(input: { guestName: string; relation?: string; message: string }): Promise<WishRecord> {
    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdminClient();
      const { data, error } = await supabase
        .from('wishes')
        .insert({
          guest_name: input.guestName,
          relation: input.relation ?? '',
          message: input.message,
          approved: false,
        })
        .select('*')
        .single();
      if (error) throw error;
      return {
        id: String(data.id),
        guestName: String(data.guest_name),
        relation: String(data.relation ?? ''),
        message: String(data.message),
        approved: Boolean(data.approved),
        createdAt: String(data.created_at),
      };
    }

    try {
      const row = await prisma.wish.create({
        data: {
          guestName: input.guestName,
          relation: input.relation ?? '',
          message: input.message,
          approved: false,
        },
      });
      return {
        ...row,
        createdAt: row.createdAt.toISOString(),
      };
    } catch {
      const wish: WishRecord = {
        id: `wish-${Date.now()}`,
        guestName: input.guestName,
        relation: input.relation ?? '',
        message: input.message,
        approved: false,
        createdAt: new Date().toISOString(),
      };
      memoryStore.wishes.unshift(wish);
      return wish;
    }
  },

  async approveWish(id: string, approved = true): Promise<WishRecord> {
    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdminClient();
      const { data, error } = await supabase
        .from('wishes')
        .update({ approved })
        .eq('id', id)
        .select('*')
        .single();
      if (error) throw error;
      return {
        id: String(data.id),
        guestName: String(data.guest_name),
        relation: String(data.relation ?? ''),
        message: String(data.message),
        approved: Boolean(data.approved),
        createdAt: String(data.created_at),
      };
    }

    try {
      const row = await prisma.wish.update({
        where: { id },
        data: { approved },
      });
      return {
        ...row,
        createdAt: row.createdAt.toISOString(),
      };
    } catch {
      const target = memoryStore.wishes.find((w) => w.id === id);
      if (!target) throw new Error('WISH_NOT_FOUND');
      target.approved = approved;
      return target;
    }
  },

  async deleteWish(id: string): Promise<void> {
    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdminClient();
      const { error } = await supabase.from('wishes').delete().eq('id', id);
      if (error) throw error;
      return;
    }

    try {
      await prisma.wish.delete({ where: { id } });
    } catch {
      memoryStore.wishes = memoryStore.wishes.filter((w) => w.id !== id);
    }
  },
};
