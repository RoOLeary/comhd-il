import { router } from 'expo-router';
import {
  CalendarDays,
  CircleHelp,
  Clapperboard,
  LogOut,
  MessageSquareText,
  Handshake,
  Newspaper,
  QrCode,
  ScanLine,
  Settings,
  UserRoundPen,
  type LucideIcon,
} from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';

import { BadgeHeaderActions } from '@/components/conference/BadgeHeaderActions';
import { ActionRow } from '@/components/settings/SettingRows';
import {
  Avatar,
  Badge,
  Card,
  ScreenHeader,
  SectionLabel,
  Stagger,
  ThemedScreen,
} from '@/components/ui';
import { conference } from '@/data/conference';
import { useStore } from '@/store';
import { size, space, type, useThemedStyles } from '@/theme';

type Option = { icon: LucideIcon; title: string; subtitle?: string; onPress: () => void };

const conferenceLinks: Option[] = [
  { icon: QrCode, title: 'Badge pass', subtitle: 'Show your QR', onPress: () => router.push('/pass') },
  { icon: ScanLine, title: 'Scan QR', subtitle: 'Check-in at doors', onPress: () => router.push('/scan') },
  { icon: Handshake, title: 'My Network', subtitle: 'Scans, connections, meetings, companies', onPress: () => router.push('/network') },
  { icon: CalendarDays, title: 'My schedule', subtitle: 'Pinned sessions', onPress: () => router.push('/(drawer)/(tabs)/schedule') },
  { icon: Clapperboard, title: 'Media lounge', subtitle: 'Replays & press room', onPress: () => router.push('/lounge') },
  { icon: Newspaper, title: 'News', subtitle: 'Organiser updates', onPress: () => router.push('/(drawer)/(tabs)/news') },
];

const account: Option[] = [
  {
    icon: MessageSquareText,
    title: 'Event help',
    subtitle: 'Chat with the team',
    onPress: () => router.push('/(drawer)/(tabs)/knowledge'),
  },
  { icon: UserRoundPen, title: 'Edit profile', onPress: () => router.push('/edit-profile') },
  { icon: Settings, title: 'Settings', onPress: () => router.push('/settings') },
  { icon: CircleHelp, title: 'Help & feedback', onPress: () => router.push('/help-feedback') },
];

function useProfileStyles() {
  return useThemedStyles((c) => ({
    content: { paddingHorizontal: space.lg, paddingTop: space.sm, paddingBottom: space.xl, gap: space.lg },
    identity: { padding: space.lg, gap: space.md, alignItems: 'center' as const },
    identityCopy: { alignItems: 'center' as const, gap: space.xxs },
    name: { ...type.heroTitle, color: c.navy, textAlign: 'center' as const },
    meta: { ...type.caption, color: c.slate, textAlign: 'center' as const },
    badges: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm, justifyContent: 'center' as const },
    stats: {
      flexDirection: 'row',
      borderTopWidth: size.hairline,
      borderTopColor: c.line,
      paddingTop: space.md,
    },
    stat: { flex: 1, alignItems: 'center' },
    statDivider: { borderLeftWidth: size.hairline, borderLeftColor: c.line },
    statValue: { ...type.heroTitle, color: c.navy },
    listCard: { overflow: 'hidden' as const },
    footnote: { ...type.caption, color: c.slate, textAlign: 'center' as const, marginTop: space.md },
  }));
}

function Section({ label, children }: { label: string; children: ReactNode }) {
  const styles = useProfileStyles();
  return (
    <View>
      <SectionLabel>{label}</SectionLabel>
      <Card style={styles.listCard}>{children}</Card>
    </View>
  );
}

function Options({ items }: { items: Option[] }) {
  return items.map((o, i) => <ActionRow key={o.title} {...o} chevron divider={i > 0} />);
}

function IdentityCard() {
  const styles = useProfileStyles();
  const user = useStore((s) => s.session);
  const favorites = useStore((s) => s.favoriteSessionIds);
  const press = useStore((s) => s.pressCredentials);

  if (!user) return null;

  const stats = [
    { label: 'Pinned', value: String(favorites.length) },
    { label: 'Event', value: 'NS26' },
    { label: 'Access', value: press ? 'Press' : 'Delegate' },
  ];

  return (
    <Card style={styles.identity}>
      <Avatar size="hero" name={user.name} imageUri={user.photoUrl} accessibilityLabel={user.name} />
      <View style={styles.identityCopy}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.meta}>
          {user.role} · {user.email}
        </Text>
      </View>
      <View style={styles.badges}>
        <Badge label={conference.name} tone="accent" />
        {press ? <Badge label="Media credentials" tone="success" /> : null}
      </View>
      <View style={styles.stats}>
        {stats.map((s, i) => (
          <View key={s.label} style={[styles.stat, i > 0 && styles.statDivider]}>
            <Text style={styles.statValue}>{s.value}</Text>
            <Text style={styles.meta}>{s.label}</Text>
          </View>
        ))}
      </View>
    </Card>
  );
}

export default function ProfileScreen() {
  const styles = useProfileStyles();
  const signOut = useStore((s) => s.signOut);
  const memberSince = useStore((s) => s.session?.memberSince);

  const confirmSignOut = () =>
    Alert.alert('Sign out?', 'You will return to the login screen.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign out',
        style: 'destructive',
        onPress: () => {
          signOut();
          router.replace('/(auth)/login');
        },
      },
    ]);

  const blocks = [
    <IdentityCard key="identity" />,
    <Section key="conference" label="Conference">
      <Options items={conferenceLinks} />
    </Section>,
    <Section key="account" label="Account">
      <Options items={account} />
    </Section>,
    <View key="signout">
      <Card style={styles.listCard}>
        <ActionRow icon={LogOut} title="Sign out" destructive divider={false} onPress={confirmSignOut} />
      </Card>
      <Text style={styles.footnote}>Member since {memberSince ?? '—'}</Text>
    </View>,
  ];

  return (
    <ThemedScreen>
      <ScreenHeader
        eyebrow={conference.dates}
        title="Profile"
        onBack={false}
        drawerMenu
        right={<BadgeHeaderActions />}
      />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {blocks.map((block, i) => (
          <Stagger key={i} index={i}>
            {block}
          </Stagger>
        ))}
      </ScrollView>
    </ThemedScreen>
  );
}