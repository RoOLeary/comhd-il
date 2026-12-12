import { days, passReference } from '@/data/conference';
import { attendeeById, speakerById } from '@/data/directory';
import { resolveNetworkContact } from '@/lib/resolveNetworkContact';
import type { ConferenceSlice, ConnectionRequest, SliceCreator } from '../types';

export const seedConnectionRequests: ConnectionRequest[] = [
  {
    id: 'cr-seed-alex',
    personKind: 'speaker',
    personId: 'alex-morgan',
    note: 'Connected at last year’s keynote.',
    at: '2026-03-10T09:00:00.000Z',
    status: 'mutual',
  },
  {
    id: 'cr-seed-lucia',
    personKind: 'attendee',
    personId: 'att-lucia',
    note: 'On-site experience working group.',
    at: '2026-03-11T14:00:00.000Z',
    status: 'mutual',
  },
];

export const createConferenceSlice: SliceCreator<ConferenceSlice> = (set, get) => ({
  scheduleDayId: days[0]?.id ?? 'day-1',
  favoriteSessionIds: [],
  favoriteCompanyIds: [],
  favoriteNewsIds: [],
  sessionReminders: {},
  speakerQuestions: [],
  networkContacts: [],
  meetingRequests: [],
  connectionRequests: seedConnectionRequests,
  pressCredentials: false,

  setScheduleDay: (dayId) => set({ scheduleDayId: dayId }, undefined, 'conference/setScheduleDay'),

  toggleFavoriteSession: (sessionId) =>
    set(
      (s) => {
        const has = s.favoriteSessionIds.includes(sessionId);
        return {
          favoriteSessionIds: has
            ? s.favoriteSessionIds.filter((id) => id !== sessionId)
            : [...s.favoriteSessionIds, sessionId],
        };
      },
      undefined,
      'conference/toggleFavorite',
    ),

  toggleFavoriteCompany: (companyId) =>
    set(
      (s) => {
        const has = s.favoriteCompanyIds.includes(companyId);
        return {
          favoriteCompanyIds: has
            ? s.favoriteCompanyIds.filter((id) => id !== companyId)
            : [...s.favoriteCompanyIds, companyId],
        };
      },
      undefined,
      'conference/toggleFavoriteCompany',
    ),

  toggleFavoriteNews: (articleId) =>
    set(
      (s) => {
        const has = s.favoriteNewsIds.includes(articleId);
        return {
          favoriteNewsIds: has
            ? s.favoriteNewsIds.filter((id) => id !== articleId)
            : [...s.favoriteNewsIds, articleId],
        };
      },
      undefined,
      'conference/toggleFavoriteNews',
    ),

  setSessionReminder: (sessionId, notificationId) =>
    set(
      (s) => {
        const next = { ...s.sessionReminders };
        if (notificationId) next[sessionId] = notificationId;
        else delete next[sessionId];
        return { sessionReminders: next };
      },
      undefined,
      'conference/setSessionReminder',
    ),

  submitSpeakerQuestion: (sessionId, text) => {
    const trimmed = text.trim();
    if (trimmed.length < 8) return { ok: false, error: 'Add a bit more so the speaker can answer it.' };
    const id = `q-${Date.now()}`;
    set(
      (s) => ({
        speakerQuestions: [
          ...s.speakerQuestions,
          { id, sessionId, text: trimmed, at: new Date().toISOString() },
        ],
      }),
      undefined,
      'conference/submitSpeakerQuestion',
    );
    return { ok: true, id };
  },

  addNetworkContact: (payload) => {
    const code = payload.trim();
    if (!code) return { ok: false };
    const userId = get().session?.id;
    if (userId && code === passReference(userId)) return { ok: false, own: true };
    if (get().networkContacts.some((c) => c.payload === code)) return { ok: true, already: true };
    const draft = resolveNetworkContact(code);
    set(
      (s) => ({
        networkContacts: [
          {
            ...draft,
            id: `nc-${Date.now()}`,
            starred: false,
            scannedAt: new Date().toISOString(),
          },
          ...s.networkContacts,
        ],
      }),
      undefined,
      'conference/addNetworkContact',
    );
    return { ok: true };
  },

  removeNetworkContact: (id) =>
    set(
      (s) => ({ networkContacts: s.networkContacts.filter((c) => c.id !== id) }),
      undefined,
      'conference/removeNetworkContact',
    ),

  toggleNetworkStar: (id) =>
    set(
      (s) => ({
        networkContacts: s.networkContacts.map((c) => (c.id === id ? { ...c, starred: !c.starred } : c)),
      }),
      undefined,
      'conference/toggleNetworkStar',
    ),

  requestMeeting: (attendeeId, slotId, slotLabel, note) => {
    if (!attendeeById(attendeeId)?.acceptsMeetings) {
      return { ok: false, error: 'This delegate isn’t taking meeting requests.' };
    }
    if (!slotId) return { ok: false, error: 'Pick a time that could work.' };
    const trimmed = note.trim();
    if (trimmed.length < 8) return { ok: false, error: 'Add a short note so they know why you want to meet.' };
    const id = `mt-${Date.now()}`;
    set(
      (s) => ({
        meetingRequests: [
          { id, attendeeId, slotId, slotLabel, note: trimmed, at: new Date().toISOString() },
          ...s.meetingRequests,
        ],
      }),
      undefined,
      'conference/requestMeeting',
    );
    return { ok: true, id };
  },

  removeMeetingRequest: (id) =>
    set(
      (s) => ({ meetingRequests: s.meetingRequests.filter((r) => r.id !== id) }),
      undefined,
      'conference/removeMeetingRequest',
    ),

  requestConnection: (personKind, personId, note) => {
    const person = personKind === 'speaker' ? speakerById(personId) : attendeeById(personId);
    if (!person?.acceptsConnections) {
      return { ok: false, error: 'This person isn’t accepting connection requests.' };
    }
    const existing = get().connectionRequests.find((r) => r.personKind === personKind && r.personId === personId);
    if (existing?.status === 'mutual') {
      return { ok: true, already: true };
    }
    if (existing) return { ok: true, already: true };
    const trimmed = note.trim();
    if (trimmed.length < 8) return { ok: false, error: 'Add a short note with the request.' };
    const id = `cr-${Date.now()}`;
    set(
      (s) => ({
        connectionRequests: [
          { id, personKind, personId, note: trimmed, at: new Date().toISOString(), status: 'requested' },
          ...s.connectionRequests,
        ],
      }),
      undefined,
      'conference/requestConnection',
    );
    return { ok: true, id };
  },

  removeConnectionRequest: (id) =>
    set(
      (s) => ({ connectionRequests: s.connectionRequests.filter((r) => r.id !== id) }),
      undefined,
      'conference/removeConnectionRequest',
    ),

  setPressCredentials: (value) => set({ pressCredentials: value }, undefined, 'conference/setPressCredentials'),
});

export const selectIsFavorite =
  (sessionId: string) =>
  (s: { favoriteSessionIds: string[] }): boolean =>
    s.favoriteSessionIds.includes(sessionId);