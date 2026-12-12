import { useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';

import { Badge, ScreenHeader, ThemedScreen } from '@/components/ui';
import { isEmbargoActive, storyById } from '@/data/conference';
import { useStore } from '@/store';
import { space, type, useThemedStyles } from '@/theme';

export default function EmbargoStoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const story = storyById(id ?? '');
  const press = useStore((s) => s.pressCredentials);
  const styles = useThemedStyles((palette) => ({
    content: { padding: space.lg, gap: space.md, paddingBottom: space.xxl },
    headline: { ...type.heroTitle, color: palette.navy },
    lede: { ...type.bodySemibold, color: palette.navy },
    body: { ...type.body, color: palette.navy, lineHeight: 22 },
    meta: { ...type.caption, color: palette.slate },
  }));

  if (!story) {
    return (
      <ThemedScreen>
        <ScreenHeader title="Story" />
        <View style={styles.content}>
          <Text style={styles.body}>Story not found.</Text>
        </View>
      </ThemedScreen>
    );
  }

  const locked = !press || isEmbargoActive(story.embargoUntil);

  return (
    <ThemedScreen>
      <ScreenHeader eyebrow="Press materials" title="Embargoed story" />
      <ScrollView contentContainerStyle={styles.content}>
        <Badge
          tone={locked ? 'warn' : 'success'}
          label={locked ? 'Under embargo' : 'Cleared for publication'}
        />
        {locked ? (
          <Text style={styles.meta}>
            {!press
              ? 'Enable press credentials to read this material.'
              : `Available after ${new Date(story.embargoUntil).toLocaleString()}.`}
          </Text>
        ) : (
          <>
            <Text style={styles.headline}>{story.headline}</Text>
            <Text style={styles.lede}>{story.lede}</Text>
            <Text style={styles.body}>{story.body}</Text>
          </>
        )}
      </ScrollView>
    </ThemedScreen>
  );
}