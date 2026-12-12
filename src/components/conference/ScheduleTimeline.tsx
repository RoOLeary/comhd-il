import { router } from 'expo-router';
import { Heart } from 'lucide-react-native';
import { useMemo } from 'react';
import { Text, View } from 'react-native';

import { AskQuestionComposer } from '@/components/conference/AskQuestionComposer';
import { SessionReminderButton } from '@/components/conference/SessionReminderButton';
import { Badge, PressableScale } from '@/components/ui';
import type { ConferenceSession } from '@/data/conference';
import { formatSessionTime, formatTimelineGap, timelineClustersForDay } from '@/data/conference';
import { useIsFavoriteSession, useStore } from '@/store';
import { card, icon, radius, shadowCard, size, space, type, useColors, useThemedStyles } from '@/theme';

const MIN_GAP_MINUTES = 20;
/** Time column only — the connector sits under the timestamps, not in a second rail. */
const TIME_COL = 46;

type BlockProps = {
  session: ConferenceSession;
  hasOverlap: boolean;
  compact?: boolean;
};

function TimelineSessionBlock({ session, hasOverlap, compact }: BlockProps) {
  const c = useColors();
  const isFavorite = useIsFavoriteSession(session.id);
  const toggleFavorite = useStore((s) => s.toggleFavoriteSession);
  const endTime = formatSessionTime(session.endAt);

  const styles = useThemedStyles((palette) => ({
    block: {
      flex: 1,
      minWidth: 0,
      ...card,
      ...shadowCard,
      padding: compact ? space.sm : space.md,
      gap: space.xs,
      backgroundColor: palette.white,
      borderColor: isFavorite ? palette.blue : palette.line,
      borderWidth: isFavorite ? 1.5 : size.hairline,
    },
    row: { flexDirection: 'row' as const, alignItems: 'flex-start' as const, gap: space.xs },
    title: { ...type.bodySemibold, color: palette.navy, flex: 1 },
    meta: { ...type.caption, color: palette.slate },
    badges: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: space.xs, alignItems: 'center' as const },
    actions: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 0 },
    fav: { padding: space.xxs },
  }));

  return (
    <View style={styles.block}>
      <PressableScale
        onPress={() => router.push(`/event/${session.id}`)}
        accessibilityRole="button"
        accessibilityLabel={session.title}
        style={{ gap: space.xs }}
      >
        <View style={styles.row}>
          <Text style={styles.title} numberOfLines={2}>
            {session.title}
          </Text>
          <View style={styles.actions}>
            <SessionReminderButton session={session} />
            <PressableScale
              onPress={() => toggleFavorite(session.id)}
              style={styles.fav}
              accessibilityRole="button"
              accessibilityLabel={isFavorite ? 'Remove from my schedule' : 'Add to my schedule'}
            >
              <Heart
                size={icon.sm}
                color={isFavorite ? c.blue : c.slate}
                fill={isFavorite ? c.blue : 'transparent'}
                strokeWidth={icon.strokeWidth}
              />
            </PressableScale>
          </View>
        </View>
        <Text style={styles.meta} numberOfLines={1}>
          {endTime} · {session.room}
        </Text>
        <View style={styles.badges}>
          <Badge label={session.track} tone="neutral" />
          {hasOverlap ? <Badge label="Overlaps" tone="warn" /> : null}
        </View>
      </PressableScale>
      <AskQuestionComposer session={session} compact />
    </View>
  );
}

type Props = {
  dayId: string;
  overlapIds: Set<string>;
};

export function ScheduleTimeline({ dayId, overlapIds }: Props) {
  const clusters = useMemo(() => timelineClustersForDay(dayId), [dayId]);

  const styles = useThemedStyles((palette) => ({
    list: { paddingHorizontal: space.lg, paddingBottom: space.md },
    row: { flexDirection: 'row' as const, alignItems: 'stretch' as const },
    timeCol: { width: TIME_COL, alignItems: 'center' as const },
    time: { ...type.captionMedium, color: palette.navy, lineHeight: 16, textAlign: 'center' as const },
    dot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      marginTop: 4,
      backgroundColor: palette.blue,
      borderWidth: 2,
      borderColor: palette.surface,
    },
    dotWarn: { backgroundColor: palette.amber },
    line: {
      width: 2,
      flex: 1,
      minHeight: space.md,
      backgroundColor: palette.line,
      marginTop: 4,
    },
    gapRow: { flexDirection: 'row' as const, alignItems: 'stretch' as const, minHeight: 28 },
    gapLine: { width: 2, flex: 1, minHeight: 24, backgroundColor: palette.line },
    gapPill: {
      ...type.microRegular,
      color: palette.slate,
      backgroundColor: palette.tint,
      paddingHorizontal: space.sm,
      paddingVertical: space.xxs,
      borderRadius: radius.pill,
      overflow: 'hidden' as const,
      alignSelf: 'center' as const,
      marginLeft: space.md,
    },
    cards: { flex: 1, flexDirection: 'row' as const, gap: space.sm, paddingLeft: space.md, paddingBottom: space.md },
    cardsStack: { flex: 1, gap: space.sm, paddingLeft: space.md, paddingBottom: space.md },
  }));

  if (clusters.length === 0) return null;

  return (
    <View style={styles.list}>
      {clusters.map((cluster, index) => {
        const startLabel = formatSessionTime(new Date(cluster.startMs).toISOString());
        const clusterOverlaps =
          cluster.sessions.length > 1 || cluster.sessions.some((s) => overlapIds.has(s.id));
        const prev = index > 0 ? clusters[index - 1] : undefined;
        const gapMinutes = prev ? Math.round((cluster.startMs - prev.endMs) / 60_000) : 0;
        const isLast = index === clusters.length - 1;

        return (
          <View key={`${cluster.startMs}-${cluster.sessions.map((s) => s.id).join('-')}`}>
            {gapMinutes >= MIN_GAP_MINUTES ? (
              <View style={styles.gapRow}>
                <View style={styles.timeCol}>
                  <View style={styles.gapLine} />
                </View>
                <Text style={styles.gapPill}>{formatTimelineGap(gapMinutes)}</Text>
              </View>
            ) : null}
            <View style={styles.row}>
              <View style={styles.timeCol}>
                <Text style={styles.time}>{startLabel}</Text>
                <View style={[styles.dot, clusterOverlaps && styles.dotWarn]} />
                {!isLast ? <View style={styles.line} /> : null}
              </View>
              {cluster.sessions.length === 1 ? (
                <View style={styles.cards}>
                  <TimelineSessionBlock
                    session={cluster.sessions[0]!}
                    hasOverlap={overlapIds.has(cluster.sessions[0]!.id)}
                  />
                </View>
              ) : (
                <View style={styles.cardsStack}>
                  {cluster.sessions.map((session) => (
                    <TimelineSessionBlock
                      key={session.id}
                      session={session}
                      hasOverlap={overlapIds.has(session.id)}
                      compact
                    />
                  ))}
                </View>
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
}
