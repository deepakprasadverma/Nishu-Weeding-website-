'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Heart,
  Lock,
  LogOut,
  MessageCircle,
  Plus,
  Search,
  Settings,
  Trash2,
  Upload,
  Users,
} from 'lucide-react';
import { WEDDING_CONFIG, type EventId } from '@/config/wedding';
import type { GuestRecord, SiteSettingsRecord, WishRecord } from '@/lib/db/types';
import { EVENT_IDS } from '@/lib/validations';
import { buildWhatsAppUrl } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input, Textarea } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';

interface AdminDashboardProps {
  initialAuthenticated: boolean;
  initialGuests: GuestRecord[];
  initialWishes: WishRecord[];
  initialSettings: SiteSettingsRecord | null;
}

export function AdminDashboard({
  initialAuthenticated,
  initialGuests,
  initialWishes,
  initialSettings,
}: AdminDashboardProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [guests, setGuests] = useState<GuestRecord[]>(initialGuests);
  const [wishes, setWishes] = useState<WishRecord[]>(initialWishes);
  const [settings, setSettings] = useState<SiteSettingsRecord>(
    initialSettings ?? {
      id: 'default',
      showGiftSection: true,
      showLiveStream: true,
      liveStreamUrl: 'https://www.youtube.com/embed/jfKfPfyJRdk',
      showMusic: true,
      showOpeningCurtain: true,
      updatedAt: '',
    }
  );

  const [activeTab, setActiveTab] = useState<'guests' | 'wishes' | 'settings'>('guests');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'CONFIRMED' | 'DECLINED' | 'PENDING'>('ALL');
  const [mealFilter, setMealFilter] = useState<'ALL' | 'VEG' | 'JAIN' | 'NON_VEG'>('ALL');
  const [eventFilter, setEventFilter] = useState<'ALL' | EventId>('ALL');

  // New guest form
  const [newName, setNewName] = useState('');
  const [newFamilyTitle, setNewFamilyTitle] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newMaxGuests, setNewMaxGuests] = useState(2);
  const [newInvitedEvents, setNewInvitedEvents] = useState<EventId[]>([...EVENT_IDS]);
  const [newNotes, setNewNotes] = useState('');
  const [creatingGuest, setCreatingGuest] = useState(false);

  // CSV bulk import
  const [csvText, setCsvText] = useState('');
  const [importingCsv, setImportingCsv] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [savingSettings, setSavingSettings] = useState(false);

  const notify = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3500);
  };

  const loadAllAdminData = async () => {
    const [gRes, wRes, sRes] = await Promise.all([
      fetch('/api/admin/guests'),
      fetch('/api/admin/wishes'),
      fetch('/api/settings'),
    ]);
    if (gRes.ok) {
      const gData = await gRes.json();
      setGuests(gData.guests ?? []);
    }
    if (wRes.ok) {
      const wData = await wRes.json();
      setWishes(wData.wishes ?? []);
    }
    if (sRes.ok) {
      const sData = await sRes.json();
      if (sData.settings) setSettings(sData.settings);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setLoggingIn(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Incorrect password.');
        return;
      }
      setAuthenticated(true);
      setPassword('');
      await loadAllAdminData();
    } catch {
      setAuthError('Failed to sign in.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/login', { method: 'DELETE' });
    setAuthenticated(false);
  };

  const handleCreateGuest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || newInvitedEvents.length === 0) return;
    setCreatingGuest(true);
    try {
      const res = await fetch('/api/admin/guests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newName.trim(),
          familyTitle: newFamilyTitle.trim(),
          phone: newPhone.trim(),
          maxGuests: newMaxGuests,
          invitedEvents: newInvitedEvents,
          notes: newNotes.trim(),
        }),
      });
      const data = await res.json();
      if (res.ok && data.guest) {
        setGuests((prev) => [data.guest, ...prev]);
        setNewName('');
        setNewFamilyTitle('');
        setNewPhone('');
        setNewMaxGuests(2);
        setNewInvitedEvents([...EVENT_IDS]);
        setNewNotes('');
        notify(`Created invite /invite/${data.guest.slug}`);
      } else {
        notify(data.error || 'Failed to add guest.');
      }
    } finally {
      setCreatingGuest(false);
    }
  };

  const handleCsvImport = async () => {
    const lines = csvText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return;

    const rows = lines
      .filter((line, idx) => !(idx === 0 && line.toLowerCase().startsWith('name,')))
      .map((line) => {
        const [name = '', familyTitle = '', phone = '', maxGuestsRaw = '2', eventsRaw = '', notes = ''] =
          line.split(',').map((s) => s.trim());
        const parsedEvents = eventsRaw
          ? eventsRaw
              .split(/[|;]/)
              .map((s) => s.trim().toLowerCase())
              .filter((s): s is EventId => (EVENT_IDS as readonly string[]).includes(s))
          : [...EVENT_IDS];
        return {
          name,
          familyTitle,
          phone,
          maxGuests: Math.min(20, Math.max(1, Number(maxGuestsRaw) || 2)),
          invitedEvents: parsedEvents.length > 0 ? parsedEvents : [...EVENT_IDS],
          notes,
        };
      })
      .filter((r) => r.name.length >= 2);

    if (rows.length === 0) {
      notify('No valid rows found. Format: name,familyTitle,phone,maxGuests,haldi|sangeet|wedding,notes');
      return;
    }

    setImportingCsv(true);
    try {
      const res = await fetch('/api/admin/guests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ guests: rows }),
      });
      const data = await res.json();
      if (res.ok) {
        setGuests((prev) => [...(data.guests ?? []), ...prev]);
        setCsvText('');
        notify(`Imported ${data.createdCount} guests!`);
      } else {
        notify(data.error || 'CSV import failed.');
      }
    } finally {
      setImportingCsv(false);
    }
  };

  const handleCsvFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCsvText(reader.result);
      }
    };
    reader.readAsText(file);
  };

  const handleDeleteGuest = async (id: string) => {
    const res = await fetch(`/api/admin/guests/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setGuests((prev) => prev.filter((g) => g.id !== id));
      notify('Guest removed.');
    }
  };

  const handleCopyInviteLink = async (slug: string) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const link = `${origin}/invite/${slug}`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(link);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 2000);
    }
  };

  const handleModerateWish = async (id: string, approved: boolean) => {
    const res = await fetch('/api/admin/wishes', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, approved }),
    });
    if (res.ok) {
      const data = await res.json();
      setWishes((prev) => prev.map((w) => (w.id === id ? data.wish : w)));
      notify(approved ? 'Wish approved for carousel!' : 'Wish hidden from carousel.');
    }
  };

  const handleDeleteWish = async (id: string) => {
    const res = await fetch(`/api/admin/wishes?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (res.ok) {
      setWishes((prev) => prev.filter((w) => w.id !== id));
      notify('Wish deleted.');
    }
  };

  const handleSaveSettings = async () => {
    setSavingSettings(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          showGiftSection: settings.showGiftSection,
          showLiveStream: settings.showLiveStream,
          liveStreamUrl: settings.liveStreamUrl,
          showMusic: settings.showMusic,
          showOpeningCurtain: settings.showOpeningCurtain,
        }),
      });
      const data = await res.json();
      if (res.ok && data.settings) {
        setSettings(data.settings);
        notify('Site section settings saved!');
      } else {
        notify(data.error || 'Failed to update settings.');
      }
    } finally {
      setSavingSettings(false);
    }
  };

  const stats = useMemo(() => {
    const totalAllottedSeats = guests.reduce((acc, g) => acc + g.maxGuests, 0);
    const confirmedGuests = guests.filter((g) => g.rsvp?.status === 'CONFIRMED');
    const confirmedSeats = confirmedGuests.reduce((acc, g) => acc + (g.rsvp?.guestCount ?? 0), 0);
    const pendingHouseholds = guests.filter((g) => !g.rsvp).length;
    const declinedHouseholds = guests.filter((g) => g.rsvp?.status === 'DECLINED').length;

    const mealCounts = { VEG: 0, JAIN: 0, NON_VEG: 0 };
    const eventCounts: Record<EventId, number> = {
      haldi: 0,
      mehendi: 0,
      sangeet: 0,
      wedding: 0,
      reception: 0,
    };

    for (const g of confirmedGuests) {
      if (!g.rsvp) continue;
      const headcount = g.rsvp.guestCount;
      mealCounts[g.rsvp.mealPreference] += headcount;
      for (const ev of g.rsvp.attendingEvents) {
        eventCounts[ev] += headcount;
      }
    }

    return {
      totalHouseholds: guests.length,
      totalAllottedSeats,
      confirmedHouseholds: confirmedGuests.length,
      confirmedSeats,
      pendingHouseholds,
      declinedHouseholds,
      mealCounts,
      eventCounts,
    };
  }, [guests]);

  const filteredGuests = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return guests.filter((g) => {
      if (q) {
        const hay = `${g.name} ${g.familyTitle} ${g.slug} ${g.phone}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (statusFilter === 'PENDING' && g.rsvp) return false;
      if (statusFilter === 'CONFIRMED' && g.rsvp?.status !== 'CONFIRMED') return false;
      if (statusFilter === 'DECLINED' && g.rsvp?.status !== 'DECLINED') return false;
      if (mealFilter !== 'ALL' && g.rsvp?.mealPreference !== mealFilter) return false;
      if (eventFilter !== 'ALL' && !g.invitedEvents.includes(eventFilter)) return false;
      return true;
    });
  }, [guests, searchQuery, statusFilter, mealFilter, eventFilter]);

  if (!authenticated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-ivory-silk px-4 py-12">
        <Card className="w-full max-w-md border-gold-400/70">
          <CardHeader className="text-center">
            <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-maroon-800 text-gold-200">
              <Lock className="h-6 w-6" />
            </div>
            <CardTitle>Host Admin Panel</CardTitle>
            <p className="text-xs text-espresso-muted">
              {WEDDING_CONFIG.couple.bride.firstName.en} &amp;{' '}
              {WEDDING_CONFIG.couple.groom.firstName.en} · Guest &amp; RSVP Manager
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4" data-testid="admin-login-form">
              <div>
                <label htmlFor="admin-password" className="text-sm font-semibold text-maroon-900">
                  Admin Password
                </label>
                <Input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter host password"
                  className="mt-1.5"
                />
              </div>
              {authError && (
                <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-800">
                  {authError}
                </p>
              )}
              <Button type="submit" variant="gold" disabled={loggingIn} className="w-full">
                {loggingIn ? 'Signing in...' : 'Unlock Dashboard'}
              </Button>
              <div className="text-center">
                <Link href="/" className="text-xs text-maroon-700 underline-offset-4 hover:underline">
                  ← Back to Wedding Invitation
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-ivory-100 pb-16">
      <header className="border-b border-gold-300/60 bg-maroon-950 px-4 py-4 text-ivory-50 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-gold-300">
              Host Concierge Dashboard
            </p>
            <h1 className="font-display text-2xl font-bold">
              {WEDDING_CONFIG.couple.bride.firstName.en} &amp;{' '}
              {WEDDING_CONFIG.couple.groom.firstName.en}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button asChild size="sm" variant="gold">
              <a href="/api/admin/rsvps/export">
                <Download className="h-3.5 w-3.5" />
                Export RSVPs CSV
              </a>
            </Button>
            <Button asChild size="sm" variant="outline" className="border-gold-400/50 text-gold-200 hover:bg-maroon-800">
              <Link href="/">
                <ExternalLink className="h-3.5 w-3.5" />
                View Invite
              </Link>
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={handleLogout}
              className="text-ivory-200 hover:bg-maroon-800 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-4 pt-8 sm:px-6">
        {feedback && (
          <div
            role="status"
            className="rounded-2xl border border-emerald-400 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900"
          >
            {feedback}
          </div>
        )}

        {/* KPI Cards */}
        <section aria-label="RSVP Summary" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Card>
            <CardContent className="p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-espresso-muted">
                Total Households
              </p>
              <p className="mt-2 font-display text-3xl font-bold text-maroon-900">
                {stats.totalHouseholds}
              </p>
              <p className="mt-1 text-xs text-espresso-muted">
                {stats.totalAllottedSeats} allotted seats
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-espresso-muted">
                Confirmed Headcount
              </p>
              <p className="mt-2 font-display text-3xl font-bold text-emerald-700">
                {stats.confirmedSeats}
              </p>
              <p className="mt-1 text-xs text-espresso-muted">
                {stats.confirmedHouseholds} families confirmed
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-espresso-muted">
                Pending / Declined
              </p>
              <p className="mt-2 font-display text-3xl font-bold text-maroon-800">
                {stats.pendingHouseholds} / {stats.declinedHouseholds}
              </p>
              <p className="mt-1 text-xs text-espresso-muted">Awaiting reply / Regrets</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-espresso-muted">
                Meals (Veg · Jain · Non-Veg)
              </p>
              <p className="mt-2 font-display text-2xl font-bold text-maroon-900">
                {stats.mealCounts.VEG} · {stats.mealCounts.JAIN} · {stats.mealCounts.NON_VEG}
              </p>
              <p className="mt-1 text-xs text-espresso-muted">Confirmed plates</p>
            </CardContent>
          </Card>
        </section>

        {/* Event-wise counts */}
        <Card>
          <CardContent className="grid grid-cols-2 gap-3 p-5 sm:grid-cols-5">
            {WEDDING_CONFIG.events.map((ev) => (
              <div
                key={ev.id}
                className="rounded-xl border border-gold-300/60 bg-ivory-100 p-3 text-center"
              >
                <p className="text-xs font-semibold text-maroon-800">{ev.title.en}</p>
                <p className="mt-1 font-display text-2xl font-bold text-maroon-950">
                  {stats.eventCounts[ev.id]}
                </p>
                <p className="text-[11px] text-espresso-muted">confirmed guests</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant={activeTab === 'guests' ? 'default' : 'outline'}
            onClick={() => setActiveTab('guests')}
            data-testid="tab-guests"
          >
            <Users className="h-4 w-4" />
            Guests &amp; RSVPs ({guests.length})
          </Button>
          <Button
            type="button"
            variant={activeTab === 'wishes' ? 'default' : 'outline'}
            onClick={() => setActiveTab('wishes')}
            data-testid="tab-wishes"
          >
            <Heart className="h-4 w-4" />
            Guestbook Wishes ({wishes.length})
          </Button>
          <Button
            type="button"
            variant={activeTab === 'settings' ? 'default' : 'outline'}
            onClick={() => setActiveTab('settings')}
            data-testid="tab-settings"
          >
            <Settings className="h-4 w-4" />
            Section Toggles
          </Button>
        </div>

        {/* Tab 1: Guests & RSVPs */}
        {activeTab === 'guests' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Add Guest */}
              <Card className="lg:col-span-7">
                <CardHeader>
                  <CardTitle className="text-xl">Add Guest &amp; Generate Invite Link</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleCreateGuest} className="space-y-4" data-testid="add-guest-form">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <Input
                        required
                        placeholder="Guest Name (e.g., Rohan & Priya Nair)"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                      />
                      <Input
                        placeholder="Family Greeting (e.g., The Nair Family)"
                        value={newFamilyTitle}
                        onChange={(e) => setNewFamilyTitle(e.target.value)}
                      />
                      <Input
                        placeholder="WhatsApp Phone (e.g., +919876543210)"
                        value={newPhone}
                        onChange={(e) => setNewPhone(e.target.value)}
                      />
                      <Input
                        type="number"
                        min={1}
                        max={20}
                        value={newMaxGuests}
                        onChange={(e) => setNewMaxGuests(Number(e.target.value))}
                        placeholder="Max Seats"
                      />
                    </div>

                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-maroon-900">
                        Invited Ceremonies
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {WEDDING_CONFIG.events.map((ev) => {
                          const active = newInvitedEvents.includes(ev.id);
                          return (
                            <button
                              key={ev.id}
                              type="button"
                              onClick={() =>
                                setNewInvitedEvents((prev) =>
                                  prev.includes(ev.id)
                                    ? prev.filter((item) => item !== ev.id)
                                    : [...prev, ev.id]
                                )
                              }
                              className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                                active
                                  ? 'border-maroon-800 bg-maroon-800 text-white'
                                  : 'border-gold-300 bg-white text-espresso'
                              }`}
                            >
                              {ev.title.en}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <Input
                      placeholder="Internal note (table / room / relation)"
                      value={newNotes}
                      onChange={(e) => setNewNotes(e.target.value)}
                    />

                    <Button type="submit" variant="gold" disabled={creatingGuest}>
                      <Plus className="h-4 w-4" />
                      {creatingGuest ? 'Creating...' : 'Add Guest'}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* CSV Bulk Import */}
              <Card className="lg:col-span-5">
                <CardHeader>
                  <CardTitle className="text-xl">Bulk Import CSV</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-xs text-espresso-muted">
                    Columns: <code>name,familyTitle,phone,maxGuests,haldi|sangeet|wedding,notes</code>
                  </p>
                  <input
                    type="file"
                    accept=".csv,text/csv"
                    onChange={handleCsvFileUpload}
                    className="block w-full text-xs text-espresso file:mr-3 file:rounded-full file:border-0 file:bg-gold-100 file:px-3 file:py-1.5 file:font-semibold file:text-maroon-900"
                  />
                  <Textarea
                    rows={4}
                    value={csvText}
                    onChange={(e) => setCsvText(e.target.value)}
                    placeholder="Amit & Neha Joshi,Joshi Family,+919811199999,3,sangeet|wedding|reception,Jaipur"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    disabled={importingCsv || !csvText.trim()}
                    onClick={handleCsvImport}
                    className="w-full"
                  >
                    <Upload className="h-4 w-4" />
                    {importingCsv ? 'Importing...' : 'Import Guests from CSV'}
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Search & Filters */}
            <Card>
              <CardContent className="space-y-4 p-5">
                <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-3.5 h-4 w-4 text-espresso-muted" />
                    <Input
                      placeholder="Search name, family, slug..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                  <select
                    aria-label="Filter by RSVP status"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
                    className="h-11 rounded-xl border border-gold-300/80 bg-white px-3 text-sm"
                  >
                    <option value="ALL">All Statuses</option>
                    <option value="CONFIRMED">Confirmed</option>
                    <option value="PENDING">Pending</option>
                    <option value="DECLINED">Declined</option>
                  </select>
                  <select
                    aria-label="Filter by meal preference"
                    value={mealFilter}
                    onChange={(e) => setMealFilter(e.target.value as typeof mealFilter)}
                    className="h-11 rounded-xl border border-gold-300/80 bg-white px-3 text-sm"
                  >
                    <option value="ALL">All Meal Preferences</option>
                    <option value="VEG">Veg</option>
                    <option value="JAIN">Jain</option>
                    <option value="NON_VEG">Non-Veg</option>
                  </select>
                  <select
                    aria-label="Filter by event"
                    value={eventFilter}
                    onChange={(e) => setEventFilter(e.target.value as typeof eventFilter)}
                    className="h-11 rounded-xl border border-gold-300/80 bg-white px-3 text-sm"
                  >
                    <option value="ALL">All Ceremonies</option>
                    {WEDDING_CONFIG.events.map((ev) => (
                      <option key={ev.id} value={ev.id}>
                        {ev.title.en}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Guest List */}
                <div className="space-y-3">
                  {filteredGuests.map((guest) => {
                    const origin =
                      typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000';
                    const inviteUrl = `${origin}/invite/${guest.slug}`;
                    const whatsappMessage = `Namaste ${guest.familyTitle || guest.name}! With great joy, we invite you to celebrate the wedding of ${WEDDING_CONFIG.couple.bride.firstName.en} & ${WEDDING_CONFIG.couple.groom.firstName.en} (${WEDDING_CONFIG.weddingDate.display.en} · ${WEDDING_CONFIG.weddingDate.city.en}). View your personal invitation & RSVP here: ${inviteUrl}`;

                    return (
                      <div
                        key={guest.id}
                        className="flex flex-col justify-between gap-4 rounded-2xl border border-gold-300/60 bg-white p-4 sm:flex-row sm:items-center"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-display text-lg font-bold text-maroon-900">
                              {guest.name}
                            </h3>
                            {guest.rsvp?.status === 'CONFIRMED' ? (
                              <Badge variant="emerald">
                                Confirmed ({guest.rsvp.guestCount}/{guest.maxGuests}) ·{' '}
                                {guest.rsvp.mealPreference}
                              </Badge>
                            ) : guest.rsvp?.status === 'DECLINED' ? (
                              <Badge variant="muted">Declined</Badge>
                            ) : (
                              <Badge>Pending · Max {guest.maxGuests}</Badge>
                            )}
                          </div>
                          <p className="text-xs text-espresso-muted">
                            <code>/invite/{guest.slug}</code>
                            {guest.phone ? ` · ${guest.phone}` : ''}
                            {guest.notes ? ` · ${guest.notes}` : ''}
                          </p>
                          {guest.rsvp?.message && (
                            <p className="text-xs italic text-maroon-800">“{guest.rsvp.message}”</p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => handleCopyInviteLink(guest.slug)}
                          >
                            {copiedSlug === guest.slug ? (
                              <Check className="h-3.5 w-3.5" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                            {copiedSlug === guest.slug ? 'Copied' : 'Copy Link'}
                          </Button>

                          <Button asChild size="sm" variant="gold">
                            <a
                              href={buildWhatsAppUrl(guest.phone, whatsappMessage)}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              WhatsApp
                            </a>
                          </Button>

                          <Button asChild size="sm" variant="ghost">
                            <Link href={`/invite/${guest.slug}`} target="_blank">
                              <ExternalLink className="h-3.5 w-3.5" />
                            </Link>
                          </Button>

                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            aria-label={`Delete ${guest.name}`}
                            onClick={() => handleDeleteGuest(guest.id)}
                            className="text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Tab 2: Guestbook Moderation */}
        {activeTab === 'wishes' && (
          <Card>
            <CardHeader>
              <CardTitle>Moderate Guestbook Wishes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {wishes.map((wish) => (
                <div
                  key={wish.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-gold-300/60 bg-white p-4 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="font-display text-lg font-bold text-maroon-900">
                        {wish.guestName}
                      </p>
                      <Badge variant={wish.approved ? 'emerald' : 'default'}>
                        {wish.approved ? 'Approved' : 'Pending Approval'}
                      </Badge>
                    </div>
                    {wish.relation && (
                      <p className="text-xs text-espresso-muted">{wish.relation}</p>
                    )}
                    <p className="text-sm text-espresso">“{wish.message}”</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant={wish.approved ? 'outline' : 'gold'}
                      onClick={() => handleModerateWish(wish.id, !wish.approved)}
                    >
                      {wish.approved ? 'Hide' : 'Approve'}
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDeleteWish(wish.id)}
                      className="text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Tab 3: Section Toggles */}
        {activeTab === 'settings' && (
          <Card>
            <CardHeader>
              <CardTitle>Invitation Section Controls</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex items-center justify-between rounded-2xl border border-gold-300/50 bg-white p-4">
                <div>
                  <p className="font-semibold text-maroon-900">Gift / Digital Shagun Section</p>
                  <p className="text-xs text-espresso-muted">Show UPI QR &amp; ID section on invite</p>
                </div>
                <Switch
                  checked={settings.showGiftSection}
                  onCheckedChange={(val) =>
                    setSettings((s) => ({ ...s, showGiftSection: val }))
                  }
                />
              </div>

              <div className="space-y-3 rounded-2xl border border-gold-300/50 bg-white p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-maroon-900">Wedding Live Stream Section</p>
                    <p className="text-xs text-espresso-muted">Show YouTube embed broadcast block</p>
                  </div>
                  <Switch
                    checked={settings.showLiveStream}
                    onCheckedChange={(val) =>
                      setSettings((s) => ({ ...s, showLiveStream: val }))
                    }
                  />
                </div>
                <Input
                  value={settings.liveStreamUrl}
                  onChange={(e) =>
                    setSettings((s) => ({ ...s, liveStreamUrl: e.target.value }))
                  }
                  placeholder="YouTube URL or embed link"
                />
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-gold-300/50 bg-white p-4">
                <div>
                  <p className="font-semibold text-maroon-900">Background Music Toggle</p>
                  <p className="text-xs text-espresso-muted">Allow guests to play ambient music</p>
                </div>
                <Switch
                  checked={settings.showMusic}
                  onCheckedChange={(val) => setSettings((s) => ({ ...s, showMusic: val }))}
                />
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-gold-300/50 bg-white p-4">
                <div>
                  <p className="font-semibold text-maroon-900">Opening Royal Curtain</p>
                  <p className="text-xs text-espresso-muted">Animated envelope entrance screen</p>
                </div>
                <Switch
                  checked={settings.showOpeningCurtain}
                  onCheckedChange={(val) =>
                    setSettings((s) => ({ ...s, showOpeningCurtain: val }))
                  }
                />
              </div>

              <Button
                type="button"
                variant="gold"
                disabled={savingSettings}
                onClick={handleSaveSettings}
                data-testid="save-settings-btn"
              >
                {savingSettings ? 'Saving...' : 'Save Section Settings'}
              </Button>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
