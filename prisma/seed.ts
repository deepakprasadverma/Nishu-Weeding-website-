import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const SAMPLE_GUESTS = [
  {
    slug: 'sharma-family-udaipur',
    name: 'Dr. Arvind & Sunita Sharma',
    familyTitle: 'The Sharma Family',
    phone: '+919829010101',
    maxGuests: 4,
    invitedEvents: ['haldi', 'mehendi', 'sangeet', 'wedding', 'reception'],
    notes: 'Bride maternal uncle family — Suite 104',
    rsvp: {
      status: 'CONFIRMED',
      attendingEvents: ['haldi', 'mehendi', 'sangeet', 'wedding', 'reception'],
      guestCount: 4,
      mealPreference: 'VEG',
      message: 'Counting down the days! So excited for the celebrations in Jamua & Hazaribag.',
    },
  },
  {
    slug: 'kapoor-family-delhi',
    name: 'Rajiv & Meera Kapoor',
    familyTitle: 'Kapoor Parivaar',
    phone: '+919811120202',
    maxGuests: 3,
    invitedEvents: ['sangeet', 'wedding', 'reception'],
    notes: 'Groom family friends from Golf Links',
    rsvp: {
      status: 'CONFIRMED',
      attendingEvents: ['sangeet', 'wedding', 'reception'],
      guestCount: 3,
      mealPreference: 'NON_VEG',
      message: 'Heartiest congratulations to both families!',
    },
  },
  {
    slug: 'jain-family-jaipur',
    name: 'Siddharth & Pooja Jain',
    familyTitle: 'Jain Family',
    phone: '+919828030303',
    maxGuests: 2,
    invitedEvents: ['mehendi', 'sangeet', 'wedding', 'reception'],
    notes: 'Pure Jain meal counter requested',
    rsvp: {
      status: 'CONFIRMED',
      attendingEvents: ['sangeet', 'wedding', 'reception'],
      guestCount: 2,
      mealPreference: 'JAIN',
      message: 'Wishing Ananya & Rohan eternal bliss!',
    },
  },
  {
    slug: 'mehta-family-mumbai',
    name: 'Karan & Nisha Mehta',
    familyTitle: 'Mehta Family',
    phone: '+919820040404',
    maxGuests: 2,
    invitedEvents: ['haldi', 'mehendi', 'sangeet', 'wedding', 'reception'],
    notes: 'Bride college best friend',
    rsvp: null,
  },
  {
    slug: 'verma-family-bengaluru',
    name: 'Aditya & Rhea Verma',
    familyTitle: 'Verma Household',
    phone: '+919900050505',
    maxGuests: 2,
    invitedEvents: ['sangeet', 'wedding', 'reception'],
    notes: 'Groom tech colleagues',
    rsvp: null,
  },
  {
    slug: 'agarwal-parivaar',
    name: 'Prakash & Rekha Agarwal',
    familyTitle: 'Agarwal Parivaar',
    phone: '+919810060606',
    maxGuests: 5,
    invitedEvents: ['haldi', 'mehendi', 'sangeet', 'wedding', 'reception'],
    notes: 'Close family elders',
    rsvp: {
      status: 'CONFIRMED',
      attendingEvents: ['wedding', 'reception'],
      guestCount: 4,
      mealPreference: 'VEG',
      message: 'God bless the lovely couple always.',
    },
  },
  {
    slug: 'singhania-family',
    name: 'Vikram & Tanya Singhania',
    familyTitle: 'Singhania Family',
    phone: '+919830070707',
    maxGuests: 3,
    invitedEvents: ['sangeet', 'wedding', 'reception'],
    notes: 'Kolkata guests',
    rsvp: {
      status: 'DECLINED',
      attendingEvents: [],
      guestCount: 0,
      mealPreference: 'VEG',
      message: 'We will join via live stream from London. Sending all our love!',
    },
  },
  {
    slug: 'bhatia-brothers',
    name: 'Sahil & Kabir Bhatia',
    familyTitle: 'Bhatia Squad',
    phone: '+919899080808',
    maxGuests: 2,
    invitedEvents: ['haldi', 'mehendi', 'sangeet', 'wedding', 'reception'],
    notes: 'Groom squad',
    rsvp: null,
  },
  {
    slug: 'deshmukh-pune',
    name: 'Anjali & Vivek Deshmukh',
    familyTitle: 'Deshmukh Family',
    phone: '+919765090909',
    maxGuests: 3,
    invitedEvents: ['wedding', 'reception'],
    notes: 'Reception & Wedding invite',
    rsvp: null,
  },
  {
    slug: 'khanna-chandigarh',
    name: 'Harpreet & Simran Khanna',
    familyTitle: 'Khanna Family',
    phone: '+919814012345',
    maxGuests: 4,
    invitedEvents: ['mehendi', 'sangeet', 'wedding', 'reception'],
    notes: 'Sangeet dance performance group',
    rsvp: {
      status: 'CONFIRMED',
      attendingEvents: ['mehendi', 'sangeet', 'wedding'],
      guestCount: 4,
      mealPreference: 'NON_VEG',
      message: 'Our Sangeet medley is ready! See you on the dance floor!',
    },
  },
];

const SAMPLE_WISHES = [
  {
    guestName: 'Meera & Rajiv Kapoor',
    relation: 'Family Friends · New Delhi',
    message:
      'May your journey together be filled with laughter, patience, and unforgettable wedding evenings. Blessings always!',
    approved: true,
  },
  {
    guestName: 'Nisha Mehta',
    relation: 'Bride’s Best Friend · Mumbai',
    message:
      'From late-night college talks to watching you walk down the aisle—Ananya & Rohan, you two are pure magic together!',
    approved: true,
  },
  {
    guestName: 'Dr. Arvind & Sunita Sharma',
    relation: 'Mama & Mami · Udaipur',
    message:
      'Sada saubhagyavati bhava! May Lord Ganesha shower endless harmony, prosperity, and joy upon your new home.',
    approved: true,
  },
  {
    guestName: 'Vikram Singhania',
    relation: 'London',
    message:
      'Joining you in spirit for the Pheras! Wishing you both a lifetime of adventures and warm morning coffees.',
    approved: false,
  },
];

async function main() {
  await prisma.siteSetting.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      showGiftSection: true,
      showLiveStream: true,
      liveStreamUrl: 'https://www.youtube.com/embed/jfKfPfyJRdk',
      showMusic: true,
      showOpeningCurtain: true,
    },
  });

  for (const guest of SAMPLE_GUESTS) {
    const upserted = await prisma.guest.upsert({
      where: { slug: guest.slug },
      update: {
        name: guest.name,
        familyTitle: guest.familyTitle,
        phone: guest.phone,
        maxGuests: guest.maxGuests,
        invitedEvents: JSON.stringify(guest.invitedEvents),
        notes: guest.notes,
      },
      create: {
        slug: guest.slug,
        name: guest.name,
        familyTitle: guest.familyTitle,
        phone: guest.phone,
        maxGuests: guest.maxGuests,
        invitedEvents: JSON.stringify(guest.invitedEvents),
        notes: guest.notes,
      },
    });

    if (guest.rsvp) {
      await prisma.rsvp.upsert({
        where: { guestId: upserted.id },
        update: {
          status: guest.rsvp.status,
          attendingEvents: JSON.stringify(guest.rsvp.attendingEvents),
          guestCount: guest.rsvp.guestCount,
          mealPreference: guest.rsvp.mealPreference,
          message: guest.rsvp.message,
        },
        create: {
          guestId: upserted.id,
          status: guest.rsvp.status,
          attendingEvents: JSON.stringify(guest.rsvp.attendingEvents),
          guestCount: guest.rsvp.guestCount,
          mealPreference: guest.rsvp.mealPreference,
          message: guest.rsvp.message,
        },
      });
    }
  }

  const existingWishes = await prisma.wish.count();
  if (existingWishes === 0) {
    await prisma.wish.createMany({
      data: SAMPLE_WISHES,
    });
  }

  console.log('Seeded 10 guests, sample RSVPs, 4 wishes, and default site settings.');
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
