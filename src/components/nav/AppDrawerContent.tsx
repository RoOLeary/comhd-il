import { router } from 'expo-router';
import {
  Building2,
  CircleHelp,
  Handshake,
  Mic2,
  QrCode,
  ScanLine,
  Search,
  Settings,
  UserRound,
  Users,
} from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar } from '@/components/ui';
import { conference } from '@/data/conference';
import { useStore } from '@/store';
import { icon, radius, space, type, useColors, useThemedStyles } from '@/theme';

type Item = {
  label: string;
  hint?: string;
  icon: typeof Search;
  onPress: () => void;
};

type DrawerContentProps = {
  navigation: { closeDrawer: () => void };
};

export function AppDrawerContent({ navigation }: DrawerContentProps) {
  const insets = useSafeAreaInsets();
  const user = useStore((s) => s.session);
  const c = useColors();
  const styles = useThemedStyles((palette) => ({
    header: {
      paddingHorizontal: space.lg,
      paddingBottom: space.lg,
      gap: space.md,
      borderBottomWidth: 1,
      borderBottomColor: palette.line,
    },
    brand: { ...type.pill, color: palette.blue },
    title: { ...type.heroTitle, color: palette.navy },
    meta: { ...type.caption, color: palette.slate },
    section: { ...type.micro, color: palette.slate, marginTop: space.lg, marginBottom: space.xs, paddingHorizontal: space.lg },
    row: {
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      gap: space.md,
      paddingHorizontal: space.lg,
      paddingVertical: space.md,
    },
    rowPressed: { backgroundColor: palette.tint },
    rowLabel: { ...type.bodyMedium, color: palette.navy, flex: 1 },
    rowHint: { ...type.microRegular, color: palette.slate },
  }));

  const closeAnd = (fn: () => void) => () => {
    navigation.closeDrawer();
    fn();
  };

  const explore: Item[] = [
    { label: 'Search', hint: 'People, companies, sessions', icon: Search, onPress: closeAnd(() => router.push('/search')) },
    { label: 'Speakers', hint: 'Keynotes & workshops', icon: Mic2, onPress: closeAnd(() => router.push('/speakers')) },
    { label: 'Attendees', hint: 'Delegate directory', icon: Users, onPress: closeAnd(() => router.push('/attendees')) },
    { label: 'My Network', hint: 'Scans, connections, meetings, companies', icon: Handshake, onPress: closeAnd(() => router.push('/network')) },
    { label: 'Companies', hint: 'Exhibitors & sponsors', icon: Building2, onPress: closeAnd(() => router.push('/companies')) },
  ];

  const badge: Item[] = [
    { label: 'Badge pass', icon: QrCode, onPress: closeAnd(() => router.push('/pass')) },
    { label: 'Scan QR', icon: ScanLine, onPress: closeAnd(() => router.push('/scan')) },
  ];

  const account: Item[] = [
    {
      label: 'My profile',
      icon: UserRound,
      onPress: closeAnd(() => router.push('/(drawer)/(tabs)/profile')),
    },
    { label: 'Settings', icon: Settings, onPress: closeAnd(() => router.push('/settings')) },
    {
      label: 'Help',
      icon: CircleHelp,
      onPress: closeAnd(() => router.push('/(drawer)/(tabs)/knowledge')),
    },
  ];

  const renderSection = (title: string, items: Item[]) => (
    <View key={title}>
      <Text style={styles.section}>{title}</Text>
      {items.map((item) => (
        <Pressable
          key={item.label}
          accessibilityRole="button"
          onPress={item.onPress}
          style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
        >
          <item.icon size={icon.md} color={c.navy} strokeWidth={icon.strokeWidth} />
          <View style={{ flex: 1 }}>
            <Text style={styles.rowLabel}>{item.label}</Text>
            {item.hint ? <Text style={styles.rowHint}>{item.hint}</Text> : null}
          </View>
        </Pressable>
      ))}
    </View>
  );

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: c.surface }}
      contentContainerStyle={{ paddingTop: insets.top + space.sm, paddingBottom: insets.bottom + space.lg }}
    >
      <View style={styles.header}>
        <Text style={styles.brand}>{conference.name}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.md }}>
          <Avatar size="lg" name={user?.name ?? 'Guest'} imageUri={user?.photoUrl} />
          <View style={{ flex: 1 }}>
            <Text style={styles.title} numberOfLines={1}>
              {user?.name ?? 'Guest'}
            </Text>
            <Text style={styles.meta} numberOfLines={1}>
              {user?.role ?? 'Delegate'} · {conference.dates}
            </Text>
          </View>
        </View>
      </View>
      {renderSection('Directory', explore)}
      {renderSection('On-site', badge)}
      {renderSection('Account', account)}
    </ScrollView>
  );
}