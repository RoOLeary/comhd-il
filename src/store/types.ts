import type { StateCreator } from 'zustand';

export type Confidence = 'high' | 'medium' | 'low';

export type UserMessage = { id: string; role: 'user'; text: string; at: string; approved?: boolean };
export type AssistantMessage = {
  id: string;
  role: 'assistant';
  title?: string;
  text: string;
  confidence?: Confidence;
  source?: string;
  at: string;
};
export type SystemMessage = { id: string; role: 'system'; text: string; success?: boolean };
export type Message = UserMessage | AssistantMessage | SystemMessage;

export type Product = {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  categoryId: string;
  badge?: string;
  rating: number;
  /** Remote image URL when catalog media is available. */
  imageUrl?: string;
};

export type Category = { id: string; label: string; emoji: string };

export type PromoSlide = { id: string; title: string; subtitle: string; cta: string; tone: 'ink' | 'accent' };

export type CatalogSlice = {
  categories: Category[];
  products: Product[];
  promos: PromoSlide[];
  selectedCategoryId: string | null;
  setCategory: (id: string | null) => void;
  cartCount: number;
  /** Items in the bag keyed by product id. */
  cartLines: Record<string, number>;
  /** Browse surfaces — add line at qty 1 or remove the line entirely. */
  toggleCartItem: (productId: string) => void;
  /** Cart screen — increment quantity for an existing line. */
  addToCart: (productId: string) => void;
  setCartLineQty: (productId: string, qty: number) => void;
  clearCart: () => void;
};

export type ThreadId = 'support' | 'knowledge';

export type Thread = {
  messages: Message[];
  draft: string;
  busy: boolean;
  loadingLabel: string | null;
};

export type ChatSlice = {
  threads: Record<ThreadId, Thread>;
  setDraft: (thread: ThreadId, text: string) => void;
  send: (thread: ThreadId, text: string) => Promise<void>;
  askQuestion: (thread: ThreadId, text: string) => void;
  reset: (thread: ThreadId) => void;
};

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  role: string;
  memberSince: string;
  photoUrl?: string | null;
};

export type AuthSlice = {
  session: AuthUser | null;
  authBusy: boolean;
  signIn: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signUp: (name: string, email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  requestPasswordReset: (email: string) => Promise<{ ok: boolean; error?: string }>;
  signOut: () => void;
  updateProfile: (patch: { name: string; role?: string; photoUrl?: string | null }) => Promise<{ ok: boolean; error?: string }>;
};

export type SocialNetwork = 'linkedin' | 'x' | 'instagram';

export type PrefsSlice = {
  notifyAnswers: boolean;
  notifyPromos: boolean;
  darkMode: boolean;
  reduceMotion: boolean;
  connectedSocials: Record<SocialNetwork, boolean>;
  setPref: (key: BooleanPref, value: boolean) => void;
  setSocialConnected: (network: SocialNetwork, value: boolean) => void;
};

export type BooleanPref = 'notifyAnswers' | 'notifyPromos' | 'darkMode' | 'reduceMotion';

export type SpeakerQuestion = {
  id: string;
  sessionId: string;
  text: string;
  at: string;
};

export type NetworkContact = {
  id: string;
  payload: string;
  name: string;
  title?: string;
  company?: string;
  personKind?: 'attendee' | 'speaker';
  personId?: string;
  starred: boolean;
  scannedAt: string;
};

export type MeetingRequest = {
  id: string;
  attendeeId: string;
  slotId: string;
  slotLabel: string;
  note: string;
  at: string;
};

export type ConnectionStatus = 'requested' | 'mutual';

export type ConnectionRequest = {
  id: string;
  personKind: 'attendee' | 'speaker';
  personId: string;
  note: string;
  at: string;
  status: ConnectionStatus;
};

export type ConferenceSlice = {
  scheduleDayId: string;
  favoriteSessionIds: string[];
  favoriteCompanyIds: string[];
  favoriteNewsIds: string[];
  /** OS notification id keyed by session id. */
  sessionReminders: Record<string, string>;
  speakerQuestions: SpeakerQuestion[];
  networkContacts: NetworkContact[];
  meetingRequests: MeetingRequest[];
  connectionRequests: ConnectionRequest[];
  pressCredentials: boolean;
  setScheduleDay: (dayId: string) => void;
  toggleFavoriteSession: (sessionId: string) => void;
  toggleFavoriteCompany: (companyId: string) => void;
  toggleFavoriteNews: (articleId: string) => void;
  setSessionReminder: (sessionId: string, notificationId: string | null) => void;
  submitSpeakerQuestion: (sessionId: string, text: string) => { ok: boolean; error?: string; id?: string };
  addNetworkContact: (payload: string) => { ok: boolean; already?: boolean; own?: boolean };
  removeNetworkContact: (id: string) => void;
  toggleNetworkStar: (id: string) => void;
  requestMeeting: (
    attendeeId: string,
    slotId: string,
    slotLabel: string,
    note: string,
  ) => { ok: boolean; error?: string; id?: string };
  removeMeetingRequest: (id: string) => void;
  requestConnection: (
    personKind: 'attendee' | 'speaker',
    personId: string,
    note: string,
  ) => { ok: boolean; error?: string; already?: boolean; id?: string };
  removeConnectionRequest: (id: string) => void;
  setPressCredentials: (value: boolean) => void;
};

export type FeedbackSlice = {
  usefulVotes: Record<string, boolean>;
  voteUseful: (thread: ThreadId, msgId: string) => void;
};

export type StoreState = CatalogSlice & ChatSlice & AuthSlice & PrefsSlice & FeedbackSlice & ConferenceSlice;

export type SliceCreator<T> = StateCreator<
  StoreState,
  [['zustand/devtools', never], ['zustand/persist', unknown]],
  [],
  T
>;