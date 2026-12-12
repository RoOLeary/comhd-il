import type { PromoSlide } from '@/store/types';

export type ConferenceDay = { id: string; label: string; date: string };

export type ConferenceSession = {
  id: string;
  title: string;
  subtitle: string;
  track: string;
  room: string;
  dayId: string;
  startAt: string;
  endAt: string;
  speakers: string[];
  description: string;
  tags: string[];
  /** When true, delegates can pre-submit a question for the speaker Q&A. */
  acceptsQuestions?: boolean;
  /** Optional hero image — placeholders used when omitted. */
  coverUrl?: string;
};

export type NewsArticle = {
  id: string;
  headline: string;
  summary: string;
  body: string;
  publishedAt: string;
  category: string;
  byline?: string;
};

export type MediaVideo = {
  id: string;
  title: string;
  duration: string;
  description: string;
  sessionId?: string;
};

export type EmbargoedStory = {
  id: string;
  headline: string;
  lede: string;
  body: string;
  embargoUntil: string;
};

export type LoungeStory = {
  id: string;
  kicker: string;
  title: string;
  summary: string;
  href: string;
  tone: 'ink' | 'accent';
};

export type SocialTick = {
  id: string;
  handle: string;
  text: string;
  tag: string;
};

export type FeatureTile = {
  id: string;
  title: string;
  subtitle: string;
  route: string;
  tone: 'accent' | 'ink';
};

export const conference = {
  name: 'comhdháil',
  tagline: 'Product, platform & people',
  venue: 'Convention Centre · Dublin',
  dates: '12–14 March 2026',
} as const;

export const days: ConferenceDay[] = [
  { id: 'day-1', label: 'Day 1', date: '2026-03-12' },
  { id: 'day-2', label: 'Day 2', date: '2026-03-13' },
  { id: 'day-3', label: 'Day 3', date: '2026-03-14' },
];

export const meetingSlots = [
  ...days.flatMap((d) => [
    { id: `${d.id}-am`, label: `${d.label} · morning` },
    { id: `${d.id}-pm`, label: `${d.label} · afternoon` },
  ]),
  { id: 'flex', label: 'Hallway · anytime' },
] as const;

export const tracks = ['Keynotes', 'Engineering', 'Leadership', 'Workshops', 'Press briefings'] as const;

export const sessions: ConferenceSession[] = [
  {
    id: 'ses-opening',
    title: 'Opening keynote',
    subtitle: 'The next chapter of connected platforms',
    track: 'Keynotes',
    room: 'Main hall',
    dayId: 'day-1',
    startAt: '2026-03-12T09:00:00+00:00',
    endAt: '2026-03-12T10:00:00+00:00',
    speakers: ['Alex Morgan'],
    description:
      'Set the tone for three days of deep dives. Alex shares how organisations are unifying data, design, and delivery.',
    tags: ['keynote', 'strategy'],
    acceptsQuestions: true,
  },
  {
    id: 'ses-edge',
    title: 'Shipping at the edge',
    subtitle: 'Latency budgets that teams can keep',
    track: 'Engineering',
    room: 'Hall B',
    dayId: 'day-1',
    startAt: '2026-03-12T10:30:00+00:00',
    endAt: '2026-03-12T11:15:00+00:00',
    speakers: ['Priya Nair', 'Conor Walsh'],
    description: 'Patterns for regional rollouts, cache semantics, and observability without drowning in dashboards.',
    tags: ['infra', 'performance'],
    acceptsQuestions: true,
  },
  {
    id: 'ses-design',
    title: 'Design systems in motion',
    subtitle: 'From Figma tokens to production',
    track: 'Workshops',
    room: 'Studio 3',
    dayId: 'day-1',
    startAt: '2026-03-12T14:00:00+00:00',
    endAt: '2026-03-12T15:30:00+00:00',
    speakers: ['Maeve Byrne'],
    description: 'Hands-on session building animated components with shared tokens and accessibility baked in.',
    tags: ['design', 'workshop'],
  },
  {
    id: 'ses-mobile',
    title: 'Mobile release trains',
    subtitle: 'OTA, native binaries, and store politics',
    track: 'Engineering',
    room: 'Hall B',
    dayId: 'day-1',
    startAt: '2026-03-12T11:30:00+00:00',
    endAt: '2026-03-12T12:15:00+00:00',
    speakers: ['Conor Walsh'],
    description: 'How often to ship, what belongs in JS bundles, and keeping crash rates flat during conference season.',
    tags: ['mobile', 'release'],
    acceptsQuestions: true,
  },
  {
    id: 'ses-zero',
    title: 'Zero-downtime migrations',
    subtitle: 'Expand/contract without drama',
    track: 'Engineering',
    room: 'Hall A',
    dayId: 'day-1',
    startAt: '2026-03-12T13:00:00+00:00',
    endAt: '2026-03-12T13:45:00+00:00',
    speakers: ['Priya Nair'],
    description: 'Schema changes, dual writes, and feature flags that let you sleep during cutovers.',
    tags: ['data', 'infra'],
    acceptsQuestions: true,
  },
  {
    id: 'ses-sponsor',
    title: 'Partner showcase',
    subtitle: 'Demos in the atrium',
    track: 'Keynotes',
    room: 'Atrium',
    dayId: 'day-1',
    startAt: '2026-03-12T16:00:00+00:00',
    endAt: '2026-03-12T17:00:00+00:00',
    speakers: ['Exhibitor teams'],
    description: 'Rotate through sponsor pods for integrations, swag, and scheduled five-minute pitches.',
    tags: ['networking', 'expo'],
  },
  {
    id: 'ses-leaders',
    title: 'Leading platform teams',
    subtitle: 'Influence without owning every roadmap',
    track: 'Leadership',
    room: 'Forum 1',
    dayId: 'day-2',
    startAt: '2026-03-13T09:30:00+00:00',
    endAt: '2026-03-13T10:15:00+00:00',
    speakers: ['James Okafor'],
    description: 'How enablement squads stay aligned with product delivery and avoid becoming a ticket queue.',
    tags: ['management'],
    acceptsQuestions: true,
  },
  {
    id: 'ses-ai',
    title: 'Practical AI in the loop',
    subtitle: 'Guardrails that survive production',
    track: 'Engineering',
    room: 'Hall B',
    dayId: 'day-2',
    startAt: '2026-03-13T11:00:00+00:00',
    endAt: '2026-03-13T11:45:00+00:00',
    speakers: ['Sofia Chen'],
    description: 'Evaluation harnesses, human review, and cost controls for assistants that ship to customers.',
    tags: ['ai', 'safety'],
    acceptsQuestions: true,
  },
  {
    id: 'ses-growth',
    title: 'Growth loops for B2B',
    subtitle: 'Same slot as the AI track — pick one',
    track: 'Leadership',
    room: 'Forum 2',
    dayId: 'day-2',
    startAt: '2026-03-13T11:00:00+00:00',
    endAt: '2026-03-13T11:45:00+00:00',
    speakers: ['Niamh Doyle'],
    description: 'Pipeline experiments that compound without spamming your install base.',
    tags: ['growth', 'overlap-demo'],
    acceptsQuestions: true,
  },
  {
    id: 'ses-press',
    title: 'Press briefing',
    subtitle: 'Embargo: product roadmap preview',
    track: 'Press briefings',
    room: 'Media suite',
    dayId: 'day-2',
    startAt: '2026-03-13T15:00:00+00:00',
    endAt: '2026-03-13T15:45:00+00:00',
    speakers: ['Comms team'],
    description: 'Under-embargo look at Q3 launches. Credentialed press only — stories unlock at embargo time in the lounge.',
    tags: ['press', 'embargo'],
  },
  {
    id: 'ses-day2-keynote',
    title: 'Day two keynote',
    subtitle: 'Trust at scale',
    track: 'Keynotes',
    room: 'Main hall',
    dayId: 'day-2',
    startAt: '2026-03-13T10:30:00+00:00',
    endAt: '2026-03-13T11:00:00+00:00',
    speakers: ['Alex Morgan'],
    description: 'Privacy, safety, and reliability expectations when your product is in every pocket.',
    tags: ['keynote', 'trust'],
    acceptsQuestions: true,
  },
  {
    id: 'ses-docs',
    title: 'Docs as product',
    subtitle: 'Onboarding that converts',
    track: 'Workshops',
    room: 'Studio 2',
    dayId: 'day-2',
    startAt: '2026-03-13T14:00:00+00:00',
    endAt: '2026-03-13T14:45:00+00:00',
    speakers: ['Maeve Byrne', 'James Okafor'],
    description: 'Measure docs like a funnel, ship examples that run, and keep screenshots honest.',
    tags: ['docs', 'devrel'],
  },
  {
    id: 'ses-staff',
    title: 'Staff engineering paths',
    subtitle: 'IC ladders that do not stall',
    track: 'Leadership',
    room: 'Forum 1',
    dayId: 'day-2',
    startAt: '2026-03-13T16:00:00+00:00',
    endAt: '2026-03-13T16:45:00+00:00',
    speakers: ['James Okafor'],
    description: 'Scope, sponsorship, and storytelling for seniors who are not chasing people management.',
    tags: ['career', 'management'],
    acceptsQuestions: true,
  },
  {
    id: 'ses-breakfast',
    title: 'Community breakfast',
    subtitle: 'Open tables · bring your badge',
    track: 'Workshops',
    room: 'West atrium',
    dayId: 'day-3',
    startAt: '2026-03-14T08:00:00+00:00',
    endAt: '2026-03-14T09:00:00+00:00',
    speakers: ['Host team'],
    description: 'Informal meetups by interest area before the final day programme kicks off.',
    tags: ['community', 'networking'],
  },
  {
    id: 'ses-accessibility',
    title: 'Accessibility audits that stick',
    subtitle: 'From checklist to culture',
    track: 'Engineering',
    room: 'Hall B',
    dayId: 'day-3',
    startAt: '2026-03-14T10:00:00+00:00',
    endAt: '2026-03-14T10:45:00+00:00',
    speakers: ['Sofia Chen', 'Maeve Byrne'],
    description: 'Bake WCAG checks into CI, design reviews, and the same Jira workflow engineers already use.',
    tags: ['a11y', 'quality'],
    acceptsQuestions: true,
  },
  {
    id: 'ses-rn-lab',
    title: 'React Native lab',
    subtitle: 'Animations and lists that glide',
    track: 'Workshops',
    room: 'Studio 3',
    dayId: 'day-3',
    startAt: '2026-03-14T11:00:00+00:00',
    endAt: '2026-03-14T12:30:00+00:00',
    speakers: ['Conor Walsh'],
    description: 'Hands-on with Reanimated, flash lists, and profiling jank on real devices.',
    tags: ['workshop', 'mobile'],
  },
  {
    id: 'ses-fireside',
    title: 'Founder fireside',
    subtitle: 'Candid Q&A',
    track: 'Leadership',
    room: 'Forum 1',
    dayId: 'day-3',
    startAt: '2026-03-14T14:00:00+00:00',
    endAt: '2026-03-14T14:45:00+00:00',
    speakers: ['Alex Morgan', 'Niamh Doyle'],
    description: 'Funding winters, platform bets, and when to say no to a lucrative custom deal.',
    tags: ['leadership', 'fireside'],
    acceptsQuestions: true,
  },
  {
    id: 'ses-closing',
    title: 'Closing fireside',
    subtitle: 'What we will ship together',
    track: 'Keynotes',
    room: 'Main hall',
    dayId: 'day-3',
    startAt: '2026-03-14T16:00:00+00:00',
    endAt: '2026-03-14T17:00:00+00:00',
    speakers: ['Alex Morgan', 'Panel guests'],
    description: 'Audience Q&A and commitments from partners. Network in the atrium straight after.',
    tags: ['keynote', 'networking'],
    acceptsQuestions: true,
  },
];

export const newsArticles: NewsArticle[] = [
  {
    id: 'news-1',
    headline: 'Registration opens at 08:00 in the west atrium',
    summary: 'Badge pickup, QR activation, and press credentials are all running from the west atrium this morning.',
    body: 'Collect your lanyard at the west atrium from 08:00. Open the Pass screen to display your QR for express lanes. Press attendees should visit the media desk for lounge access. Last names A–L use the north bank of desks; M–Z the south. If your QR will not scan, staff can reprint on the spot.',
    publishedAt: '2026-03-12T07:00:00+00:00',
    category: 'Logistics',
    byline: 'Ops desk',
  },
  {
    id: 'news-2',
    headline: 'Keynote live stream now in the media lounge',
    summary: 'Virtual passes get the main hall with a short delay. Replays land in the lounge within two hours.',
    body: 'Virtual passes include delayed streams of keynotes and selected tracks. Full replays appear in the lounge within two hours of each session end. Chapters are marked against the published run of show. Caption files follow the same window.',
    publishedAt: '2026-03-12T08:15:00+00:00',
    category: 'Programme',
    byline: 'Media lounge',
  },
  {
    id: 'news-3',
    headline: 'Partner showcase tonight in Hall C',
    summary: 'Demos, drinks, and lightning talks from 18:30. Badge QR at the door.',
    body: 'Hall C transforms after sessions wrap. Bring your badge QR for entry. Press receive early access from 18:00 via the media lounge. Coat check is beside door 4. Last pour is 21:30; the hall clears at 22:00 for overnight reset.',
    publishedAt: '2026-03-12T12:00:00+00:00',
    category: 'Social',
    byline: 'Partnerships',
  },
  {
    id: 'news-4',
    headline: 'Growth clinic waitlist moved to booth B08',
    summary: 'Harbor Analytics is taking names on the expo floor after the Forum 1 slot filled.',
    body: 'The day-two growth clinic is at capacity. Harbor staff at booth B08 (Hall 1) will add you to the overflow list for a 16:40 repeat in Studio 2. Bring a product question; they are keeping the same format.',
    publishedAt: '2026-03-12T13:40:00+00:00',
    category: 'Programme',
    byline: 'Programme office',
  },
  {
    id: 'news-5',
    headline: 'Wi-Fi: use Comhdhail-Guest, not the venue SSID',
    summary: 'The building network is rate-limited. Conference Wi-Fi is posted on your badge reverse.',
    body: 'Connect to Comhdhail-Guest. The password is printed on the reverse of your badge and on atrium screens. The venue SSID will appear to work, then drop during keynotes. Wired drop-ins for press are at the media desk.',
    publishedAt: '2026-03-12T09:05:00+00:00',
    category: 'Venue',
    byline: 'IT',
  },
  {
    id: 'news-6',
    headline: 'Accessibility: step-free route to Studio 3',
    summary: 'The stairs by Hall 2 are closed this afternoon. Use the east lift bank.',
    body: 'Facilities are resealing the Hall 2 stair from 14:00. Studio 3 workshops remain on. Follow signage to the east lifts, or ask a steward in a navy lanyard. Hearing loops are live in Main hall, Forum 1, and Studio 3.',
    publishedAt: '2026-03-12T11:20:00+00:00',
    category: 'Venue',
    byline: 'Delegate experience',
  },
  {
    id: 'news-7',
    headline: 'Lost property is at the cloak desk, not registration',
    summary: 'Phones, badges, and a navy Northline hoodie are waiting. Bring photo ID.',
    body: 'Found items now sit with cloak, door 1 of the west atrium, until 19:00 each day. Registration cannot hold bags. If you lose a badge, cloak will revoke the old QR and issue a reprint that still opens partner events.',
    publishedAt: '2026-03-12T15:10:00+00:00',
    category: 'Logistics',
    byline: 'Ops desk',
  },
  {
    id: 'news-8',
    headline: 'Day 2 opening moved 15 minutes later',
    summary: '“Platform strategy in a funding winter” now starts at 09:15 in the main hall.',
    body: 'Doors still open at 08:30. The delay lets AV reset after tonight’s showcase. Coffee service in the atrium is extended until 09:10. All later Day 2 slots hold their published times.',
    publishedAt: '2026-03-12T18:45:00+00:00',
    category: 'Programme',
    byline: 'Programme office',
  },
  {
    id: 'news-9',
    headline: 'Atrium lunch: hot service until 14:00, then grab-and-go',
    summary: 'Hall 1 food hall is quieter after 13:15 if you are coming out of workshops.',
    body: 'Main atrium catering runs a hot line until 14:00. After that it is sandwiches and fruit. Hall 1 (expo) stays open through the afternoon with shorter queues. Dietary labels are on every tray; allergen sheets are at each till.',
    publishedAt: '2026-03-12T10:30:00+00:00',
    category: 'Venue',
    byline: 'Catering',
  },
];

export const mediaVideos: MediaVideo[] = [
  {
    id: 'vid-1',
    title: 'Opening keynote replay',
    duration: '58:12',
    description: 'Full recording with chapter markers.',
    sessionId: 'ses-opening',
  },
  {
    id: 'vid-2',
    title: 'Edge computing panel',
    duration: '42:05',
    description: 'Audience Q&A included.',
    sessionId: 'ses-edge',
  },
  {
    id: 'vid-3',
    title: 'Sponsor spotlight reels',
    duration: '12:30',
    description: 'Short intros from ecosystem partners.',
  },
];

export const loungeStories: LoungeStory[] = [
  {
    id: 'ls-open',
    kicker: 'Day 1',
    title: 'Opening night in pictures',
    summary: 'Main hall fill, atrium lights, and the first keynote walk-on.',
    href: '/lounge/video/vid-1',
    tone: 'accent',
  },
  {
    id: 'ls-edge',
    kicker: 'Replay',
    title: 'Edge panel, uncut',
    summary: 'The full Q&A with audience clips for social cut-downs.',
    href: '/lounge/video/vid-2',
    tone: 'ink',
  },
  {
    id: 'ls-party',
    kicker: 'Tonight',
    title: 'Partner showcase teaser',
    summary: 'B-roll from Hall C before doors open to delegates.',
    href: '/news/news-3',
    tone: 'accent',
  },
  {
    id: 'ls-reels',
    kicker: 'Sponsors',
    title: 'Spotlight reels',
    summary: 'Twelve minutes of partner intros ready to embed.',
    href: '/lounge/video/vid-3',
    tone: 'ink',
  },
];

export const socialTicks: SocialTick[] = [
  { id: 't1', handle: '@northline', text: 'Keynote wrapping — full replay in the lounge in ~2h.', tag: '#comhdhail' },
  { id: 't2', handle: '@harbor', text: 'Growth clinic waitlist is open at booth B08.', tag: '#NS26' },
  { id: 't3', handle: '@greenbyte', text: 'Live notebook walkthrough after lunch, Hall 2.', tag: '#SustainableML' },
  { id: 't4', handle: '@comhdhail', text: 'Press desk is live in the west atrium. Bring credentials.', tag: '#PressRoom' },
  { id: 't5', handle: '@priya', text: 'Edge panel clips hitting the media drop now.', tag: '#comhdhail' },
  { id: 't6', handle: '@eoin', text: 'Hallway take: semantic layer roundtable was packed.', tag: '#DataTrack' },
  { id: 't7', handle: '@ops', text: 'Day 2 opener now 09:15 — coffee until 09:10.', tag: '#Programme' },
  { id: 't8', handle: '@lucia', text: 'East lifts for Studio 3 this afternoon. Stairs by Hall 2 closed.', tag: '#Access' },
];

export const embargoedStories: EmbargoedStory[] = [
  {
    id: 'story-1',
    headline: 'comhdháil announces unified data canvas',
    lede: 'A single workspace for product analytics and experimentation ships later this year.',
    body: 'According to briefing materials, the canvas connects event streams, feature flags, and session replay without forcing teams to export CSVs. Pricing remains unannounced; customers on enterprise plans get early access.',
    embargoUntil: '2026-03-13T18:00:00+00:00',
  },
  {
    id: 'story-2',
    headline: 'Academy programme expands to EMEA',
    lede: 'Certification tracks for platform engineers launch at summit.',
    body: 'The two-day certification blends classroom sessions with a capstone project reviewed by partner mentors. Embargo lifts after the closing fireside.',
    embargoUntil: '2026-03-14T17:30:00+00:00',
  },
];

export const homePromos: PromoSlide[] = [
  {
    id: 'hp1',
    title: 'Your pass',
    subtitle: 'Badge QR for sessions, lounges, and express entry.',
    cta: 'Open pass',
    tone: 'accent',
  },
  {
    id: 'hp2',
    title: 'Media lounge',
    subtitle: 'Replays, b-roll, and embargoed press materials.',
    cta: 'Enter lounge',
    tone: 'ink',
  },
  {
    id: 'hp3',
    title: 'Build your schedule',
    subtitle: 'Tap the heart on any session to pin it to your agenda.',
    cta: 'View schedule',
    tone: 'ink',
  },
];

export const featureTiles: FeatureTile[] = [
  {
    id: 'schedule',
    title: 'Schedule',
    subtitle: 'Agenda by day',
    route: '/(drawer)/(tabs)/schedule',
    tone: 'accent',
  },
  {
    id: 'network',
    title: 'My Network',
    subtitle: 'Scans & connections',
    route: '/network',
    tone: 'accent',
  },
  {
    id: 'events',
    title: 'Sessions',
    subtitle: 'Browse tracks',
    route: '/(drawer)/(tabs)/events',
    tone: 'ink',
  },
  {
    id: 'pass',
    title: 'Badge QR',
    subtitle: 'Scan at doors',
    route: '/pass',
    tone: 'accent',
  },
  {
    id: 'lounge',
    title: 'Media lounge',
    subtitle: 'Video & press',
    route: '/lounge',
    tone: 'ink',
  },
  {
    id: 'news',
    title: 'News',
    subtitle: 'Updates',
    route: '/(drawer)/(tabs)/news',
    tone: 'ink',
  },
  {
    id: 'help',
    title: 'Help',
    subtitle: 'Ask the team',
    route: '/(tabs)/knowledge',
    tone: 'ink',
  },
];

export function sessionsForDay(dayId: string): ConferenceSession[] {
  return sessions
    .filter((s) => s.dayId === dayId)
    .sort((a, b) => a.startAt.localeCompare(b.startAt));
}

/** Keynotes first, then remaining programme — used on the home session carousel. */
export function featuredHomeSessions(limit = 8): ConferenceSession[] {
  return [...sessions]
    .sort((a, b) => {
      const aKey = a.track === 'Keynotes' ? 0 : 1;
      const bKey = b.track === 'Keynotes' ? 0 : 1;
      if (aKey !== bKey) return aKey - bKey;
      return a.startAt.localeCompare(b.startAt);
    })
    .slice(0, limit);
}

function sessionInterval(session: ConferenceSession) {
  return { start: Date.parse(session.startAt), end: Date.parse(session.endAt) };
}

export function sessionsOverlap(a: ConferenceSession, b: ConferenceSession): boolean {
  if (a.dayId !== b.dayId || a.id === b.id) return false;
  const ia = sessionInterval(a);
  const ib = sessionInterval(b);
  return ia.start < ib.end && ib.start < ia.end;
}

/** Session ids on a day that share a time window with at least one other session. */
export function overlappingSessionIdsForDay(dayId: string): Set<string> {
  const daySessions = sessionsForDay(dayId);
  const ids = new Set<string>();
  for (let i = 0; i < daySessions.length; i++) {
    for (let j = i + 1; j < daySessions.length; j++) {
      const a = daySessions[i];
      const b = daySessions[j];
      if (a && b && sessionsOverlap(a, b)) {
        ids.add(a.id);
        ids.add(b.id);
      }
    }
  }
  return ids;
}

export type TimelineCluster = {
  sessions: ConferenceSession[];
  startMs: number;
  endMs: number;
};

/** Overlapping sessions grouped into one timeline row (side by side). */
export function timelineClustersForDay(dayId: string): TimelineCluster[] {
  const sorted = sessionsForDay(dayId);
  const clusters: ConferenceSession[][] = [];

  for (const session of sorted) {
    let placed = false;
    for (const cluster of clusters) {
      if (cluster.some((s) => sessionsOverlap(s, session))) {
        cluster.push(session);
        placed = true;
        break;
      }
    }
    if (!placed) clusters.push([session]);
  }

  return clusters
    .map((sessions) => {
      let startMs = Infinity;
      let endMs = -Infinity;
      for (const s of sessions) {
        const iv = sessionInterval(s);
        startMs = Math.min(startMs, iv.start);
        endMs = Math.max(endMs, iv.end);
      }
      sessions.sort((a, b) => a.startAt.localeCompare(b.startAt));
      return { sessions, startMs, endMs };
    })
    .sort((a, b) => a.startMs - b.startMs);
}

export function formatTimelineGap(minutes: number): string {
  if (minutes < 60) return `${minutes} min break`;
  const h = Math.floor(minutes / 60);
  const rem = minutes % 60;
  return rem > 0 ? `${h}h ${rem}m break` : `${h}h break`;
}

/** True if any two pinned sessions on this day overlap in time. */
export function favoritesOverlapOnDay(dayId: string, favoriteIds: string[]): boolean {
  const pinned = sessionsForDay(dayId).filter((s) => favoriteIds.includes(s.id));
  for (let i = 0; i < pinned.length; i++) {
    for (let j = i + 1; j < pinned.length; j++) {
      const a = pinned[i];
      const b = pinned[j];
      if (a && b && sessionsOverlap(a, b)) return true;
    }
  }
  return false;
}

export function sessionById(id: string): ConferenceSession | undefined {
  return sessions.find((s) => s.id === id);
}

export function newsById(id: string): NewsArticle | undefined {
  return newsArticles.find((n) => n.id === id);
}

export function videoById(id: string): MediaVideo | undefined {
  return mediaVideos.find((v) => v.id === id);
}

export function storyById(id: string): EmbargoedStory | undefined {
  return embargoedStories.find((s) => s.id === id);
}

export function formatSessionTime(iso: string): string {
  return new Date(iso).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
}

export function isEmbargoActive(embargoUntil: string, now = Date.now()): boolean {
  return new Date(embargoUntil).getTime() > now;
}

export function passReference(userId: string): string {
  return `NS26-${userId.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8) || 'GUEST'}`;
}