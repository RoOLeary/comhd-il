import { CalendarOff } from 'lucide-react-native';
import { useCallback, useRef } from 'react';
import {
  FlatList,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
  type NativeSyntheticEvent,
  type NativeScrollEvent,
} from 'react-native';

import { DaySelector } from '@/components/conference/DaySelector';
import { ScheduleTimeline } from '@/components/conference/ScheduleTimeline';
import { BadgeHeaderActions } from '@/components/conference/BadgeHeaderActions';
import { EmptyState, ScreenHeader, ThemedScreen } from '@/components/ui';
import {
  days,
  favoritesOverlapOnDay,
  overlappingSessionIdsForDay,
  sessionsForDay,
  type ConferenceDay,
} from '@/data/conference';
import { useStore } from '@/store';
import { radius, space, type, useThemedStyles } from '@/theme';

export default function ScheduleScreen() {
  const dayId = useStore((s) => s.scheduleDayId);
  const setDay = useStore((s) => s.setScheduleDay);
  const favorites = useStore((s) => s.favoriteSessionIds);
  const { width } = useWindowDimensions();
  const pager = useRef<FlatList<ConferenceDay>>(null);
  const pageIndex = Math.max(0, days.findIndex((d) => d.id === dayId));

  const styles = useThemedStyles((c) => ({
    page: { flex: 1 },
    content: { paddingBottom: space.xxl, gap: space.md },
    conflict: {
      ...type.caption,
      color: c.warnText,
      backgroundColor: c.warnBg,
      marginHorizontal: space.lg,
      padding: space.md,
      borderRadius: radius.input,
    },
  }));

  const selectDay = useCallback(
    (id: string) => {
      setDay(id);
      const index = days.findIndex((d) => d.id === id);
      if (index >= 0) {
        pager.current?.scrollToIndex({ index, animated: true });
      }
    },
    [setDay],
  );

  const onPageScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / width);
    const next = days[index];
    if (next && next.id !== dayId) setDay(next.id);
  };

  const renderDay = ({ item }: { item: ConferenceDay }) => {
    const sessions = sessionsForDay(item.id);
    const overlapIds = overlappingSessionIdsForDay(item.id);
    const pinnedConflict = favoritesOverlapOnDay(item.id, favorites);

    return (
      <View style={[styles.page, { width }]}>
        <ScrollView
            nestedScrollEnabled
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
          >
          {pinnedConflict ? (
            <Text style={styles.conflict}>
              Some of your saved sessions clash on this day — overlapping slots are marked on the timeline.
            </Text>
          ) : null}
          {sessions.length === 0 ? (
            <EmptyState
              icon={CalendarOff}
              title="No sessions"
              subtitle="Swipe to another day to view the programme."
            />
          ) : (
            <ScheduleTimeline dayId={item.id} overlapIds={overlapIds} />
          )}
        </ScrollView>
      </View>
    );
  };

  return (
    <ThemedScreen>
      <ScreenHeader
        eyebrow="Agenda"
        title="Schedule"
        onBack={false}
        drawerMenu
        right={<BadgeHeaderActions />}
      />
      <DaySelector days={days} selectedId={dayId} onSelect={selectDay} />
      <FlatList
        ref={pager}
        data={days}
        keyExtractor={(d) => d.id}
        extraData={favorites}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        initialScrollIndex={pageIndex}
        getItemLayout={(_, index) => ({ length: width, offset: width * index, index })}
        onMomentumScrollEnd={onPageScroll}
        onScrollToIndexFailed={({ index }) => {
          requestAnimationFrame(() => pager.current?.scrollToIndex({ index, animated: false }));
        }}
        renderItem={renderDay}
        style={{ flex: 1 }}
      />
    </ThemedScreen>
  );
}
