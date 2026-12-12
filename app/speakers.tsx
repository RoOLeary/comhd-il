import { router } from 'expo-router';
import { ScrollView } from 'react-native';

import { DirectoryRow } from '@/components/conference/DirectoryRow';
import { Card, ScreenHeader, ThemedScreen } from '@/components/ui';
import { companyById, speakers } from '@/data/directory';
import { space, useThemedStyles } from '@/theme';

export default function SpeakersScreen() {
  const styles = useThemedStyles(() => ({
    content: { paddingHorizontal: space.lg, paddingBottom: space.xxl },
    listCard: { overflow: 'hidden' as const },
  }));

  const sorted = [...speakers].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <ThemedScreen>
      <ScreenHeader eyebrow="Programme" title="Speakers" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.listCard}>
          {sorted.map((speaker, i) => {
            const co = companyById(speaker.companyId);
            return (
              <DirectoryRow
                key={speaker.id}
                title={speaker.name}
                subtitle={`${speaker.title} · ${co?.name ?? ''}`}
                avatarName={speaker.name}
                divider={i > 0}
                onPress={() => router.push(`/speaker/${speaker.id}`)}
              />
            );
          })}
        </Card>
      </ScrollView>
    </ThemedScreen>
  );
}