import { passReference } from '@/data/conference';
import { attendees, companyById, speakers } from '@/data/directory';
import type { NetworkContact } from '@/store/types';

type Draft = Omit<NetworkContact, 'id' | 'scannedAt' | 'starred'>;

export function resolveNetworkContact(payload: string): Draft {
  const code = payload.trim();

  for (const person of attendees) {
    if (passReference(person.id) === code) {
      const company = companyById(person.companyId);
      return {
        payload: code,
        name: person.name,
        title: person.title,
        company: company?.name,
        personKind: 'attendee',
        personId: person.id,
      };
    }
  }

  for (const person of speakers) {
    if (passReference(person.id) === code) {
      const company = companyById(person.companyId);
      return {
        payload: code,
        name: person.name,
        title: person.title,
        company: company?.name,
        personKind: 'speaker',
        personId: person.id,
      };
    }
  }

  const isBadge = code.startsWith('NS26-');
  return {
    payload: code,
    name: isBadge ? 'Unknown delegate' : 'Scanned code',
    title: isBadge ? 'Badge pass' : undefined,
    company: isBadge ? undefined : code,
  };
}
