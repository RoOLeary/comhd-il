import { sessions, sessionById, type ConferenceSession } from '@/data/conference';

export type Company = {
  id: string;
  name: string;
  tagline: string;
  booth?: string;
  website: string;
  about: string;
};

export type Speaker = {
  id: string;
  name: string;
  title: string;
  companyId: string;
  bio: string;
  topics: string[];
  acceptsConnections?: boolean;
};

export type Attendee = {
  id: string;
  name: string;
  title: string;
  companyId: string;
  bio: string;
  interests: string[];
  /** When true, other delegates can request an on-site meeting. */
  acceptsMeetings?: boolean;
  acceptsConnections?: boolean;
};

export const companies: Company[] = [
  {
    id: 'northline',
    name: 'Northline Systems',
    tagline: 'Platform infrastructure for product teams',
    booth: 'A12 · Hall 1',
    website: 'northline.example',
    about:
      'Northline builds observability, release, and edge tooling used by teams shipping weekly. Their booth hosts lightning demos and office hours with staff engineers.',
  },
  {
    id: 'harbor-analytics',
    name: 'Harbor Analytics',
    tagline: 'Decision-ready metrics without the warehouse slog',
    booth: 'B08 · Hall 1',
    website: 'harbor.example',
    about:
      'Harbor helps growth and product leaders self-serve trustworthy funnels. They are sponsoring the growth track lounge chats on day 2.',
  },
  {
    id: 'comhdhail',
    name: 'comhdháil',
    tagline: 'Conference organisers',
    website: 'comhdhail.example',
    about:
      'The team behind comhdháil — programme, operations, and delegate experience. Find the help desk beside registration in the west atrium.',
  },
  {
    id: 'greenbyte',
    name: 'Greenbyte Labs',
    tagline: 'Sustainable compute for ML workloads',
    booth: 'C04 · Hall 2',
    website: 'greenbyte.example',
    about:
      'Greenbyte optimises training pipelines for lower energy use. Several workshops feature their research partners.',
  },
];

export const speakers: Speaker[] = [
  {
    id: 'alex-morgan',
    name: 'Alex Morgan',
    title: 'Chief Product Officer',
    companyId: 'northline',
    bio: 'Alex leads product at Northline and keynotes on platform strategy. Former VP Product at a Fortune 500 retailer.',
    topics: ['Platforms', 'Roadmapping', 'Keynotes'],
    acceptsConnections: true,
  },
  {
    id: 'priya-nair',
    name: 'Priya Nair',
    title: 'Staff Engineer',
    companyId: 'northline',
    bio: 'Priya architects Northline’s edge delivery stack and speaks on reliability and progressive rollout patterns.',
    topics: ['Engineering', 'Reliability', 'Edge'],
    acceptsConnections: true,
  },
  {
    id: 'maeve-byrne',
    name: 'Maeve Byrne',
    title: 'Director of Data',
    companyId: 'harbor-analytics',
    bio: 'Maeve helps product teams adopt semantic layers. She runs the data literacy roundtables at comhdháil.',
    topics: ['Data', 'Analytics', 'Leadership'],
    acceptsConnections: true,
  },
  {
    id: 'conor-walsh',
    name: 'Conor Walsh',
    title: 'VP Engineering',
    companyId: 'northline',
    bio: 'Conor scaled Northline’s engineering org from 40 to 200. Workshops focus on incident learning and manager craft.',
    topics: ['Leadership', 'Incidents', 'Hiring'],
    acceptsConnections: true,
  },
  {
    id: 'james-okafor',
    name: 'James Okafor',
    title: 'Head of Growth',
    companyId: 'harbor-analytics',
    bio: 'James leads experimentation practice at Harbor and co-hosts the growth clinics on day 2.',
    topics: ['Growth', 'Experimentation'],
    acceptsConnections: true,
  },
  {
    id: 'sofia-chen',
    name: 'Sofia Chen',
    title: 'ML Practice Lead',
    companyId: 'greenbyte',
    bio: 'Sofia works on efficient training and green ML. Her sessions include live notebook walkthroughs.',
    topics: ['ML', 'Sustainability', 'Workshops'],
    acceptsConnections: true,
  },
  {
    id: 'niamh-doyle',
    name: 'Niamh Doyle',
    title: 'Comms Director',
    companyId: 'comhdhail',
    bio: 'Niamh runs press operations and on-site media support for comhdháil.',
    topics: ['Press', 'Comms'],
    acceptsConnections: true,
  },
];

export const attendees: Attendee[] = [
  {
    id: 'att-eoin',
    name: 'Eoin Kelly',
    title: 'Product Manager',
    companyId: 'harbor-analytics',
    bio: 'Eoin is attending from Dublin and interested in analytics maturity and vendor partnerships.',
    interests: ['Analytics', 'Partnerships'],
    acceptsMeetings: true,
    acceptsConnections: true,
  },
  {
    id: 'att-sarah',
    name: 'Sarah Lindström',
    title: 'Engineering Manager',
    companyId: 'greenbyte',
    bio: 'Sarah leads a platform squad in Stockholm and is scouting observability tooling.',
    interests: ['Observability', 'Platform'],
  },
  {
    id: 'att-omar',
    name: 'Omar Hassan',
    title: 'Founder',
    companyId: 'northline',
    bio: 'Omar is exploring expansion partnerships while catching leadership track sessions.',
    interests: ['Leadership', 'Networking'],
    acceptsMeetings: true,
    acceptsConnections: true,
  },
  {
    id: 'att-lucia',
    name: 'Lucia Ferreira',
    title: 'Designer',
    companyId: 'comhdhail',
    bio: 'Lucia supports delegate experience design and is available for hallway usability chats.',
    interests: ['UX', 'Events'],
    acceptsMeetings: true,
    acceptsConnections: true,
  },
];

const speakerByName = new Map(speakers.map((s) => [s.name.toLowerCase(), s]));

export function companyById(id: string): Company | undefined {
  return companies.find((c) => c.id === id);
}

export function speakerById(id: string): Speaker | undefined {
  return speakers.find((s) => s.id === id);
}

export function attendeeById(id: string): Attendee | undefined {
  return attendees.find((a) => a.id === id);
}

export function speakerForName(name: string): Speaker | undefined {
  return speakerByName.get(name.trim().toLowerCase());
}

export function sessionsForSpeaker(speakerId: string): ConferenceSession[] {
  const person = speakerById(speakerId);
  if (!person) return [];
  return sessions.filter((s) => s.speakers.some((n) => n === person.name));
}

export type SearchHit =
  | { kind: 'speaker'; id: string; title: string; subtitle: string }
  | { kind: 'attendee'; id: string; title: string; subtitle: string }
  | { kind: 'company'; id: string; title: string; subtitle: string }
  | { kind: 'session'; id: string; title: string; subtitle: string };

function matches(q: string, ...parts: (string | undefined)[]): boolean {
  const needle = q.trim().toLowerCase();
  if (!needle) return false;
  return parts.some((p) => p?.toLowerCase().includes(needle));
}

export function searchDirectory(query: string, limit = 40): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const hits: SearchHit[] = [];

  for (const s of speakers) {
    const co = companyById(s.companyId);
    if (matches(q, s.name, s.title, co?.name, ...s.topics)) {
      hits.push({ kind: 'speaker', id: s.id, title: s.name, subtitle: `${s.title} · ${co?.name ?? ''}` });
    }
  }
  for (const a of attendees) {
    const co = companyById(a.companyId);
    if (matches(q, a.name, a.title, co?.name, ...a.interests, a.bio)) {
      hits.push({ kind: 'attendee', id: a.id, title: a.name, subtitle: `${a.title} · ${co?.name ?? ''}` });
    }
  }
  for (const c of companies) {
    if (matches(q, c.name, c.tagline, c.about, c.booth)) {
      hits.push({ kind: 'company', id: c.id, title: c.name, subtitle: c.tagline });
    }
  }
  for (const ses of sessions) {
    if (matches(q, ses.title, ses.subtitle, ses.track, ses.room, ...ses.speakers, ...ses.tags)) {
      hits.push({
        kind: 'session',
        id: ses.id,
        title: ses.title,
        subtitle: `${ses.track} · ${ses.speakers.slice(0, 2).join(', ')}`,
      });
    }
  }

  return hits.slice(0, limit);
}

export function searchHitRoute(hit: SearchHit): string {
  switch (hit.kind) {
    case 'speaker':
      return `/speaker/${hit.id}`;
    case 'attendee':
      return `/attendee/${hit.id}`;
    case 'company':
      return `/company/${hit.id}`;
    case 'session':
      return `/event/${hit.id}`;
  }
}

export { sessionById };