import { router } from 'expo-router';
import { ScrollView, Text } from 'react-native';

import { DirectoryRow } from '@/components/conference/DirectoryRow';
import { Card, ScreenHeader, ThemedScreen } from '@/components/ui';
import { attendees, companyById } from '@/data/directory';
import { space, type, useThemedStyles } from '@/theme';

export default function AttendeesScreen() {
  const styles = useThemedStyles((palette) => ({
    content: { paddingHorizontal: space.lg, paddingBottom: space.xxl, gap: space.md },
    listCard: { overflow: 'hidden' as const },
    note: { ...type.caption, color: palette.slate },
  }));

  const sorted = [...attendees].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <ThemedScreen>
      <ScreenHeader eyebrow="Networking" title="Attendees" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.note}>Demo delegate directory — opt-in profiles you can open during hallway networking.</Text>
        <Card style={styles.listCard}>
          {sorted.map((person, i) => {
            const co = companyById(person.companyId);
            return (
              <DirectoryRow
                key={person.id}
                title={person.name}
                subtitle={`${person.title} · ${co?.name ?? ''}`}
                divider={i > 0}
                onPress={() => router.push(`/attendee/${person.id}`)}
              />
            );
          })}
        </Card>
      </ScrollView>
    </ThemedScreen>
  );
}