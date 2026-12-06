import type { EventId } from '@/config/wedding';

export type MealPreference = 'VEG' | 'NON_VEG' | 'JAIN';
export type RsvpStatus = 'CONFIRMED' | 'DECLINED';

export interface RsvpRecord {
  id: string;
  guestId: string;
  status: RsvpStatus;
  attendingEvents: EventId[];
  guestCount: number;
  mealPreference: MealPreference;
  message: string;
  submittedAt: string;
  updatedAt: string;
}

export interface GuestRecord {
  id: string;
  slug: string;
  name: string;
  familyTitle: string;
  phone: string;
  maxGuests: number;
  invitedEvents: EventId[];
  notes: string;
  createdAt: string;
  updatedAt: string;
  rsvp: RsvpRecord | null;
}

export interface WishRecord {
  id: string;
  guestName: string;
  relation: string;
  message: string;
  approved: boolean;
  createdAt: string;
}

export interface SiteSettingsRecord {
  id: string;
  showGiftSection: boolean;
  showLiveStream: boolean;
  liveStreamUrl: string;
  showMusic: boolean;
  showOpeningCurtain: boolean;
  updatedAt: string;
}
