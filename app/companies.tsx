import { router } from 'expo-router';
import { ScrollView } from 'react-native';

import { DirectoryRow } from '@/components/conference/DirectoryRow';
import { Card, ScreenHeader, ThemedScreen } from '@/components/ui';
import { companies } from '@/data/directory';
import { space, useThemedStyles } from '@/theme';

export default function CompaniesScreen() {
  const styles = useThemedStyles(() => ({
    content: { paddingHorizontal: space.lg, paddingBottom: space.xxl },
    listCard: { overflow: 'hidden' as const },
  }));

  const sorted = [...companies].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <ThemedScreen>
      <ScreenHeader eyebrow="Expo floor" title="Companies" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.listCard}>
          {sorted.map((co, i) => (
            <DirectoryRow
              key={co.id}
              title={co.name}
              subtitle={co.booth ? `${co.tagline} · ${co.booth}` : co.tagline}
              divider={i > 0}
              onPress={() => router.push(`/company/${co.id}`)}
            />
          ))}
        </Card>
      </ScrollView>
    </ThemedScreen>
  );
}