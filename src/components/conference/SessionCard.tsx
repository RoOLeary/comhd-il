import { router } from 'expo-router';
import { ChevronRight, Heart } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { AskQuestionComposer } from '@/components/conference/AskQuestionComposer';
import type { ConferenceSession } from '@/data/conference';
import { formatSessionTime } from '@/data/conference';
import { Badge, PressableScale } from '@/components/ui';
import { useIsFavoriteSession, useStore } from '@/store';
import { card, icon, shadowCard, space, type, useColors, useThemedStyles } from '@/theme';

type Props = {
  session: ConferenceSession;
  showTrack?: boolean;
  compact?: boolean;
  hasOverlap?: boolean;
};

export function SessionCard({ session, showTrack = true, compact, hasOverlap }: Props) {
  const c = useColors();
  const isFavorite = useIsFavoriteSession(session.id);
  const toggleFavorite = useStore((s) => s.toggleFavoriteSession);
  const styles = useThemedStyles((palette) => ({
    card: {
      ...card,
      ...shadowCard,
      padding: compact ? space.md : space.lg,
      gap: space.sm,
      backgroundColor: palette.white,
      borderColor: palette.line,
    },
    top: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.md },
    body: { flex: 1, gap: space.xs },
    titleRow: { flexDirection: 'row' as const, alignItems: 'flex-start' as const, gap: space.xs },
    title: { ...type.bodySemibold, color: palette.navy, flex: 1 },
    meta: { ...type.caption, color: palette.slate },
    badges: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: space.xs },
    fav: { padding: space.xs },
    trailing: { flexDirection: 'row' as const, alignItems: 'center' as const },
  }));

  const time = `${formatSessionTime(session.startAt)} – ${formatSessionTime(session.endAt)}`;

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <PressableScale
          onPress={() => router.push(`/event/${session.id}`)}
          style={styles.body}
          accessibilityRole="button"
          accessibilityLabel={session.title}
        >
          <View style={styles.titleRow}>
            <Text style={styles.title} numberOfLines={2}>
              {session.title}
            </Text>
          </View>
          {!compact ? <Text style={styles.meta}>{session.subtitle}</Text> : null}
          <Text style={styles.meta}>
            {time} · {session.room}
          </Text>
          {showTrack || hasOverlap ? (
            <View style={styles.badges}>
              {showTrack ? <Badge label={session.track} tone="neutral" /> : null}
              {hasOverlap ? <Badge label="Overlaps" tone="warn" /> : null}
            </View>
          ) : null}
        </PressableScale>
        <View style={styles.trailing}>
          <PressableScale
            onPress={() => toggleFavorite(session.id)}
            style={styles.fav}
            accessibilityRole="button"
            accessibilityLabel={isFavorite ? 'Remove from my schedule' : 'Add to my schedule'}
          >
            <Heart
              size={icon.md}
              color={isFavorite ? c.blue : c.slate}
              fill={isFavorite ? c.blue : 'transparent'}
              strokeWidth={icon.strokeWidth}
            />
          </PressableScale>
          <ChevronRight size={icon.md} color={c.slate} strokeWidth={icon.strokeWidth} />
        </View>
      </View>
      <AskQuestionComposer session={session} compact />
    </View>
  );
}