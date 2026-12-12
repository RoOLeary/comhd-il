import { router } from 'expo-router';
import { Search as SearchIcon } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';

import { DirectoryRow } from '@/components/conference/DirectoryRow';
import { Card, ScreenHeader, SectionLabel, ThemedScreen } from '@/components/ui';
import { searchDirectory, searchHitRoute, type SearchHit } from '@/data/directory';
import { icon, radius, size, space, type, useColors, useThemedStyles } from '@/theme';

const KIND_LABEL: Record<SearchHit['kind'], string> = {
  speaker: 'Speakers',
  attendee: 'Attendees',
  company: 'Companies',
  session: 'Sessions',
};

function groupHits(hits: SearchHit[]): { kind: SearchHit['kind']; items: SearchHit[] }[] {
  const order: SearchHit['kind'][] = ['speaker', 'attendee', 'company', 'session'];
  return order
    .map((kind) => ({ kind, items: hits.filter((h) => h.kind === kind) }))
    .filter((g) => g.items.length > 0);
}

export default function SearchScreen() {
  const c = useColors();
  const [query, setQuery] = useState('');
  const styles = useThemedStyles((palette) => ({
    body: { flex: 1 },
    pad: { paddingHorizontal: space.lg, paddingBottom: space.xxl, gap: space.lg },
    field: {
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      gap: space.sm,
      borderWidth: size.hairline,
      borderColor: palette.line,
      backgroundColor: palette.white,
      borderRadius: radius.field,
      paddingHorizontal: space.md,
      paddingVertical: space.sm,
    },
    input: { ...type.body, flex: 1, color: palette.navy, paddingVertical: space.xs },
    empty: { ...type.body, color: palette.slate, paddingHorizontal: space.lg },
    listCard: { overflow: 'hidden' as const },
  }));

  const hits = useMemo(() => searchDirectory(query), [query]);
  const groups = useMemo(() => groupHits(hits), [hits]);

  return (
    <ThemedScreen edges={['top', 'bottom']}>
      <ScreenHeader eyebrow="Directory" title="Search" />
      <View style={styles.body}>
        <View style={[styles.pad, { paddingTop: space.sm, gap: space.md }]}>
          <View style={styles.field}>
            <SearchIcon size={icon.md} color={c.slate} strokeWidth={icon.strokeWidth} />
            <TextInput
              style={styles.input}
              placeholder="Name, company, session, track…"
              placeholderTextColor={c.disabled}
              value={query}
              onChangeText={setQuery}
              autoFocus
              returnKeyType="search"
              clearButtonMode="while-editing"
              accessibilityLabel="Search directory"
            />
          </View>
        </View>
        <ScrollView contentContainerStyle={styles.pad} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          {query.trim().length === 0 ? (
            <Text style={styles.empty}>Search speakers, delegates, exhibitors, and sessions across comhdháil.</Text>
          ) : hits.length === 0 ? (
            <Text style={styles.empty}>No matches for “{query.trim()}”. Try a shorter phrase or another spelling.</Text>
          ) : (
            groups.map((group) => (
              <View key={group.kind}>
                <SectionLabel>{KIND_LABEL[group.kind]}</SectionLabel>
                <Card style={styles.listCard}>
                  {group.items.map((item, i) => (
                    <DirectoryRow
                      key={`${item.kind}-${item.id}`}
                      title={item.title}
                      subtitle={item.subtitle}
                      divider={i > 0}
                      onPress={() => router.push(searchHitRoute(item))}
                    />
                  ))}
                </Card>
              </View>
            ))
          )}
        </ScrollView>
      </View>
    </ThemedScreen>
  );
}