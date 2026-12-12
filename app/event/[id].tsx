import { useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';

import { AskQuestionComposer } from '@/components/conference/AskQuestionComposer';
import { FavoriteSessionButton } from '@/components/conference/FavoriteSessionButton';
import { SessionReminderButton } from '@/components/conference/SessionReminderButton';
import { Badge, Card, ScreenHeader, ThemedScreen } from '@/components/ui';
import {
  formatSessionTime,
  overlappingSessionIdsForDay,
  sessionById,
} from '@/data/conference';
import { space, type, useThemedStyles } from '@/theme';

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const session = sessionById(id ?? '');
  const hasOverlap = session
    ? overlappingSessionIdsForDay(session.dayId).has(session.id)
    : false;
  const styles = useThemedStyles((palette) => ({
    content: { padding: space.lg, gap: space.lg, paddingBottom: space.xxl },
    title: { ...type.heroTitle, color: palette.navy },
    sub: { ...type.body, color: palette.slate },
    meta: { ...type.caption, color: palette.slate },
    body: { ...type.body, color: palette.navy, lineHeight: 22 },
    tags: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: space.sm },
    speakers: { ...type.bodySemibold, color: palette.navy },
  }));

  if (!session) {
    return (
      <ThemedScreen>
        <ScreenHeader title="Session" />
        <View style={{ padding: space.lg }}>
          <Text style={styles.sub}>This session is not in the demo programme.</Text>
        </View>
      </ThemedScreen>
    );
  }

  const time = `${formatSessionTime(session.startAt)} – ${formatSessionTime(session.endAt)}`;

  return (
    <ThemedScreen>
      <ScreenHeader
        eyebrow={session.track}
        title="Session"
        right={<FavoriteSessionButton sessionId={session.id} variant="header" />}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{session.title}</Text>
        <Text style={styles.sub}>{session.subtitle}</Text>
        <Text style={styles.meta}>
          {time} · {session.room}
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.sm, alignItems: 'center' }}>
          <FavoriteSessionButton sessionId={session.id} variant="inline" />
          <SessionReminderButton session={session} variant="inline" />
        </View>
        {hasOverlap ? <Badge label="Overlaps another session" tone="warn" /> : null}
        <Card style={{ padding: space.lg, gap: space.sm }}>
          <Text style={styles.speakers}>Speakers</Text>
          <Text style={styles.body}>{session.speakers.join(' · ')}</Text>
        </Card>
        {session.acceptsQuestions ? <AskQuestionComposer session={session} /> : null}
        <Text style={styles.body}>{session.description}</Text>
        <View style={styles.tags}>
          {session.tags.map((tag) => (
            <Badge key={tag} label={tag} tone="neutral" />
          ))}
        </View>
      </ScrollView>
    </ThemedScreen>
  );
}