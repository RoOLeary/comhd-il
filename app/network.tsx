import { useState } from 'react';
import { router } from 'expo-router';
import { Building2, CalendarClock, Handshake, UserPlus } from 'lucide-react-native';
import { ScrollView, View } from 'react-native';

import { NetworkContactRow } from '@/components/conference/NetworkContactRow';
import { NetworkSavedRow } from '@/components/conference/NetworkSavedRow';
import { NetworkTabs, type NetworkTabId } from '@/components/conference/NetworkTabs';
import { Card, EmptyState, Pill, ScreenHeader, ThemedScreen } from '@/components/ui';
import { attendeeById, companyById, speakerById } from '@/data/directory';
import { useStore } from '@/store';
import { space, useThemedStyles } from '@/theme';

export default function NetworkScreen() {
  const [tab, setTab] = useState<NetworkTabId>('scanned');
  const contacts = useStore((s) => s.networkContacts);
  const connectionRequests = useStore((s) => s.connectionRequests);
  const meetingRequests = useStore((s) => s.meetingRequests);
  const favoriteCompanyIds = useStore((s) => s.favoriteCompanyIds);
  const toggleNetworkStar = useStore((s) => s.toggleNetworkStar);
  const removeNetworkContact = useStore((s) => s.removeNetworkContact);
  const removeConnectionRequest = useStore((s) => s.removeConnectionRequest);
  const removeMeetingRequest = useStore((s) => s.removeMeetingRequest);
  const toggleFavoriteCompany = useStore((s) => s.toggleFavoriteCompany);

  const styles = useThemedStyles(() => ({
    content: { paddingHorizontal: space.lg, paddingBottom: space.xxl, gap: space.md },
    listCard: { overflow: 'hidden' as const },
  }));

  const sortedContacts = [...contacts].sort((a, b) => {
    if (a.starred !== b.starred) return a.starred ? -1 : 1;
    return b.scannedAt.localeCompare(a.scannedAt);
  });

  const favoriteCompanies = favoriteCompanyIds
    .map((id) => companyById(id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <ThemedScreen>
      <ScreenHeader eyebrow="Directory" title="My Network" />
      <NetworkTabs selectedId={tab} onSelect={setTab} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {tab === 'scanned' ? (
          sortedContacts.length === 0 ? (
            <View style={{ gap: space.md }}>
              <EmptyState
                icon={Handshake}
                title="No scanned contacts yet"
                subtitle="Scan a delegate badge or any QR to save them here. Swipe a row right to star, left to remove."
              />
              <Pill size="sm" variant="outline" label="Scan QR" onPress={() => router.push('/scan')} />
            </View>
          ) : (
            <Card style={styles.listCard}>
              {sortedContacts.map((contact, i) => (
                <NetworkContactRow
                  key={contact.id}
                  contact={contact}
                  divider={i > 0}
                  onStar={() => toggleNetworkStar(contact.id)}
                  onRemove={() => removeNetworkContact(contact.id)}
                />
              ))}
            </Card>
          )
        ) : null}

        {tab === 'connections' ? (
          connectionRequests.length === 0 ? (
            <EmptyState
              icon={UserPlus}
              title="No connection requests"
              subtitle="Open a speaker or attendee profile, toggle Connect, and send a short note. Requests land here."
            />
          ) : (
            <Card style={styles.listCard}>
              {[...connectionRequests]
                .sort((a, b) => Number(b.status === 'mutual') - Number(a.status === 'mutual'))
                .map((req, i) => {
                const person = req.personKind === 'speaker' ? speakerById(req.personId) : attendeeById(req.personId);
                const company = person ? companyById(person.companyId) : undefined;
                const href =
                  req.personKind === 'speaker' ? `/speaker/${req.personId}` : `/attendee/${req.personId}`;
                return (
                  <NetworkSavedRow
                    key={req.id}
                    title={person?.name ?? 'Unknown'}
                    subtitle={[req.personKind === 'speaker' ? 'Speaker' : 'Attendee', person?.title, company?.name]
                      .filter(Boolean)
                      .join(' · ')}
                    note={req.note}
                    avatarName={person?.name}
                    connectionStatus={req.status}
                    divider={i > 0}
                    onPress={() => router.push(href)}
                    onRemove={() => removeConnectionRequest(req.id)}
                  />
                );
              })}
            </Card>
          )
        ) : null}

        {tab === 'meetings' ? (
          meetingRequests.length === 0 ? (
            <EmptyState
              icon={CalendarClock}
              title="No meeting requests"
              subtitle="On attendee profiles that accept meetings, toggle Request a meeting and pick a slot."
            />
          ) : (
            <Card style={styles.listCard}>
              {meetingRequests.map((req, i) => {
                const person = attendeeById(req.attendeeId);
                const company = person ? companyById(person.companyId) : undefined;
                return (
                  <NetworkSavedRow
                    key={req.id}
                    title={person?.name ?? 'Unknown'}
                    subtitle={[req.slotLabel, person?.title, company?.name].filter(Boolean).join(' · ')}
                    note={req.note}
                    avatarName={person?.name}
                    divider={i > 0}
                    onPress={() => router.push(`/attendee/${req.attendeeId}`)}
                    onRemove={() => removeMeetingRequest(req.id)}
                  />
                );
              })}
            </Card>
          )
        ) : null}

        {tab === 'companies' ? (
          favoriteCompanies.length === 0 ? (
            <EmptyState
              icon={Building2}
              title="No saved companies"
              subtitle="Favorite an exhibitor from their profile. Saved booths show up on this tab."
            />
          ) : (
            <Card style={styles.listCard}>
              {favoriteCompanies.map((company, i) => (
                <NetworkSavedRow
                  key={company.id}
                  title={company.name}
                  subtitle={[company.booth, company.tagline].filter(Boolean).join(' · ')}
                  avatarName={company.name}
                  divider={i > 0}
                  onPress={() => router.push(`/company/${company.id}`)}
                  onRemove={() => toggleFavoriteCompany(company.id)}
                />
              ))}
            </Card>
          )
        ) : null}
      </ScrollView>
    </ThemedScreen>
  );
}
