import { z } from 'zod';

export const EVENT_IDS = ['haldi', 'mehendi', 'sangeet', 'wedding', 'reception'] as const;
export const MEAL_PREFERENCES = ['VEG', 'NON_VEG', 'JAIN'] as const;
export const RSVP_STATUSES = ['CONFIRMED', 'DECLINED'] as const;

export const rsvpSubmissionSchema = z
  .object({
    slug: z.string().min(2).max(80).regex(/^[a-z0-9-]+$/),
    status: z.enum(RSVP_STATUSES),
    attendingEvents: z.array(z.enum(EVENT_IDS)).default([]),
    guestCount: z.number().int().min(0).max(20),
    mealPreference: z.enum(MEAL_PREFERENCES),
    message: z.string().trim().max(600).optional().default(''),
  })
  .superRefine((data, ctx) => {
    if (data.status === 'CONFIRMED') {
      if (data.guestCount < 1) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Please select at least 1 guest when accepting.',
          path: ['guestCount'],
        });
      }
      if (data.attendingEvents.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Please select at least one ceremony.',
          path: ['attendingEvents'],
        });
      }
    }
  });

export const wishSubmissionSchema = z.object({
  guestName: z.string().trim().min(2, 'Please enter your name').max(80),
  relation: z.string().trim().max(80).optional().default(''),
  message: z.string().trim().min(5, 'Please write a short blessing').max(500),
});

export const guestUpsertSchema = z.object({
  name: z.string().trim().min(2).max(100),
  familyTitle: z.string().trim().max(120).optional().default(''),
  phone: z.string().trim().max(25).optional().default(''),
  maxGuests: z.coerce.number().int().min(1).max(20),
  invitedEvents: z.array(z.enum(EVENT_IDS)).min(1),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9-]+$/)
    .optional(),
  notes: z.string().trim().max(300).optional().default(''),
});

export const siteSettingsSchema = z.object({
  showGiftSection: z.boolean(),
  showLiveStream: z.boolean(),
  liveStreamUrl: z.string().trim().url().or(z.literal('')),
  showMusic: z.boolean(),
  showOpeningCurtain: z.boolean(),
});

export function slugifyGuestName(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return base || 'royal-guest';
}
