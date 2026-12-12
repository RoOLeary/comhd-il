import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, devtools, persist } from 'zustand/middleware';
import { useShallow } from 'zustand/react/shallow';

import { createAuthSlice, DEMO_DISPLAY_NAME, DEMO_EMAIL } from './slices/auth';
import { createCatalogSlice } from './slices/catalog';
import { createChatSlice } from './slices/chat';
import { createConferenceSlice, seedConnectionRequests } from './slices/conference';
import { createFeedbackSlice } from './slices/feedback';
import { createPrefsSlice } from './slices/prefs';
import { cartLineTotal, getCartLines } from './cart';
import type { Product, StoreState, Thread, ThreadId } from './types';

type Persisted = {
  session?: StoreState['session'];
  cartCount?: number;
  cartLines?: Record<string, number>;
  notifyAnswers?: boolean;
  notifyPromos?: boolean;
  darkMode?: boolean;
  reduceMotion?: boolean;
  usefulVotes?: Record<string, boolean>;
  scheduleDayId?: string;
  favoriteSessionIds?: string[];
  sessionReminders?: Record<string, string>;
  pressCredentials?: boolean;
  connectedSocials?: StoreState['connectedSocials'];
  speakerQuestions?: StoreState['speakerQuestions'];
  networkContacts?: StoreState['networkContacts'];
  meetingRequests?: StoreState['meetingRequests'];
  connectionRequests?: StoreState['connectionRequests'];
  favoriteCompanyIds?: StoreState['favoriteCompanyIds'];
  favoriteNewsIds?: StoreState['favoriteNewsIds'];
};

export const useStore = create<StoreState>()(
  devtools(
    persist(
      (...a) => ({
        ...createCatalogSlice(...a),
        ...createChatSlice(...a),
        ...createAuthSlice(...a),
        ...createPrefsSlice(...a),
        ...createFeedbackSlice(...a),
        ...createConferenceSlice(...a),
      }),
      {
        name: 'comhdhail',
        storage: createJSONStorage(() => AsyncStorage),
        version: 13,
        migrate: (persisted, version) => {
          const p = (persisted ?? {}) as Persisted;
          const cartLines = p.cartLines ?? {};
          const fromLines = cartLineTotal(cartLines);
          const cartCount = fromLines > 0 ? fromLines : (p.cartCount ?? 0);
          const base = { ...p, cartLines, cartCount };
          let next = base;
          if (version < 2) {
            next = { ...base, darkMode: p.darkMode ?? false, reduceMotion: p.reduceMotion ?? false };
          }
          if (version < 3) {
            next = {
              ...next,
              scheduleDayId: p.scheduleDayId,
              favoriteSessionIds: p.favoriteSessionIds ?? [],
              pressCredentials: p.pressCredentials ?? false,
            };
          }
          if (version < 4) {
            next = { ...next, sessionReminders: p.sessionReminders ?? {} };
          }
          if (version < 5) {
            next = {
              ...next,
              connectedSocials: p.connectedSocials ?? { linkedin: false, x: false, instagram: false },
            };
          }
          if (version < 6) {
            next = { ...next, speakerQuestions: p.speakerQuestions ?? [] };
          }
          if (version < 7) {
            next = { ...next, networkContacts: p.networkContacts ?? [] };
          }
          if (version < 8) {
            next = { ...next, meetingRequests: p.meetingRequests ?? [] };
          }
          if (version < 9) {
            next = {
              ...next,
              connectionRequests: p.connectionRequests ?? [],
              favoriteCompanyIds: p.favoriteCompanyIds ?? [],
            };
          }
          if (version < 10) {
            const existing = (next.connectionRequests ?? []).map((r) => ({
              ...r,
              status: r.status ?? ('requested' as const),
            }));
            const seen = new Set(existing.map((r) => `${r.personKind}:${r.personId}`));
            next = {
              ...next,
              connectionRequests: [
                ...existing,
                ...seedConnectionRequests.filter((s) => !seen.has(`${s.personKind}:${s.personId}`)),
              ],
            };
          }
          const session = next.session;
          if (session?.memberSince === '2025') {
            next = { ...next, session: { ...session, memberSince: '2026' } };
          }
          if (version < 11 && session && session.name.trim().toLowerCase() === 'demo') {
            next = { ...next, session: { ...session, name: 'Rónán Ó Leary' } };
          }
          if (version < 12) {
            next = { ...next, favoriteNewsIds: p.favoriteNewsIds ?? [] };
          }
          if (version < 13) {
            const s = next.session;
            if (
              s &&
              (s.email.trim().toLowerCase() === 'demo@example.com' ||
                s.name.trim().toLowerCase() === 'demo' ||
                s.email.split('@')[0]?.toLowerCase() === 'demo')
            ) {
              next = { ...next, session: { ...s, name: DEMO_DISPLAY_NAME, email: DEMO_EMAIL } };
            }
          }
          return next;
        },
        partialize: (s) => ({
          session: s.session,
          cartCount: s.cartCount,
          cartLines: getCartLines(s),
          notifyAnswers: s.notifyAnswers,
          notifyPromos: s.notifyPromos,
          darkMode: s.darkMode,
          reduceMotion: s.reduceMotion,
          usefulVotes: s.usefulVotes,
          scheduleDayId: s.scheduleDayId,
          favoriteSessionIds: s.favoriteSessionIds,
          sessionReminders: s.sessionReminders,
          pressCredentials: s.pressCredentials,
          connectedSocials: s.connectedSocials,
          speakerQuestions: s.speakerQuestions,
          networkContacts: s.networkContacts,
          meetingRequests: s.meetingRequests,
          connectionRequests: s.connectionRequests,
          favoriteCompanyIds: s.favoriteCompanyIds,
          favoriteNewsIds: s.favoriteNewsIds,
        }),
      },
    ),
    { name: 'AppScaffold' },
  ),
);

export { useShallow };
export { cartLineTotal, getCartLines } from './cart';
export type * from './types';

export const selectProduct =
  (id: string | undefined) =>
  (s: StoreState): Product | undefined =>
    s.products.find((p) => p.id === id);

/** Derive in component `useMemo` — do not pass to `useStore`; `.filter()` is a new array every read. */
export const selectFilteredProducts = (s: StoreState): Product[] => {
  const cat = s.selectedCategoryId;
  if (!cat || cat === 'all') return s.products;
  return s.products.filter((p) => p.categoryId === cat);
};

export const selectThread =
  (id: ThreadId) =>
  (s: StoreState): Thread =>
    s.threads[id];

export const selectHasUserMessage = (id: ThreadId) => (s: StoreState) =>
  s.threads[id].messages.some((m) => m.role === 'user');

export const selectCartQty = (productId: string) => (s: StoreState) => getCartLines(s)[productId] ?? 0;

export type CartEntry = { product: Product; qty: number };

export const selectCartEntries = (s: StoreState): CartEntry[] =>
  Object.entries(getCartLines(s)).flatMap(([id, qty]) => {
    if (qty <= 0) return [];
    const product = s.products.find((p) => p.id === id);
    return product ? [{ product, qty }] : [];
  });

export const selectCartSubtotal = (s: StoreState) =>
  selectCartEntries(s).reduce((sum, { product, qty }) => sum + product.price * qty, 0);

export const useProduct = (id: string | undefined) => useStore(selectProduct(id));
export const useThread = (id: ThreadId) => useStore(selectThread(id));

export const useIsFavoriteSession = (sessionId: string) =>
  useStore((s) => s.favoriteSessionIds.includes(sessionId));

export const useIsFavoriteCompany = (companyId: string) =>
  useStore((s) => s.favoriteCompanyIds.includes(companyId));

export const useIsFavoriteNews = (articleId: string) =>
  useStore((s) => s.favoriteNewsIds.includes(articleId));

export const useConnectionStatus = (personKind?: 'attendee' | 'speaker', personId?: string) =>
  useStore((s) => {
    if (!personKind || !personId) return undefined;
    return s.connectionRequests.find((r) => r.personKind === personKind && r.personId === personId)?.status;
  });