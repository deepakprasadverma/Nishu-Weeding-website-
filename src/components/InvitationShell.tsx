import React from 'react';
import type { GuestRecord, SiteSettingsRecord, WishRecord } from '@/lib/db/types';
import { MusicProvider } from './MusicProvider';
import { FloatingControls } from './FloatingControls';
import { OpeningCurtain } from './sections/OpeningCurtain';
import { TopNav } from './sections/TopNav';
import { HeroSection } from './sections/HeroSection';
import { GreetingSection } from './sections/GreetingSection';
import { StorySection } from './sections/StorySection';
import { EventsSection } from './sections/EventsSection';
import { VenueSection } from './sections/VenueSection';
import { RsvpSection } from './sections/RsvpSection';
import { GallerySection } from './sections/GallerySection';
import { FamilySection } from './sections/FamilySection';
import { TravelSection } from './sections/TravelSection';
import { GuestbookSection } from './sections/GuestbookSection';
import { ShagunSection } from './sections/ShagunSection';
import { LiveStreamSection } from './sections/LiveStreamSection';
import { FaqAndContactSection } from './sections/FaqAndContactSection';
import { FooterSection } from './sections/FooterSection';

export function InvitationShell({
  guest,
  wishes,
  settings,
}: {
  guest: GuestRecord | null;
  wishes: WishRecord[];
  settings: SiteSettingsRecord;
}) {
  return (
    <MusicProvider enabled={settings.showMusic}>
      <OpeningCurtain enabled={settings.showOpeningCurtain} />
      <TopNav />
      <main>
        <HeroSection />
        <GreetingSection guest={guest} />
        <StorySection />
        <EventsSection invitedEvents={guest?.invitedEvents} />
        <VenueSection />
        <RsvpSection guest={guest} />
        <GallerySection />
        <FamilySection />
        <TravelSection />
        <GuestbookSection initialWishes={wishes} />
        {settings.showGiftSection && <ShagunSection />}
        {settings.showLiveStream && <LiveStreamSection streamUrl={settings.liveStreamUrl} />}
        <FaqAndContactSection />
      </main>
      <FooterSection />
      <FloatingControls />
    </MusicProvider>
  );
}
