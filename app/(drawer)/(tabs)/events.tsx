import { CalendarOff } from 'lucide-react-native';
import { useCallback, useMemo, useRef, useState } from 'react';
import {
  FlatList,
  ScrollView,
  View,
  useWindowDimensions,
  type NativeSyntheticEvent,
  type NativeScrollEvent,
} from 'react-native';

import { SessionCard } from '@/components/conference/SessionCard';
import { DaySelector } from '@/components/conference/DaySelector';
import { TrackFilter } from '@/components/conference/TrackFilter';
import { BadgeHeaderActions } from '@/components/conference/BadgeHeaderActions';
import { EmptyState, ScreenHeader, SectionLabel, ThemedScreen } from '@/components/ui';
import { days, overlappingSessionIdsForDay, sessionsForDay, type ConferenceDay } from '@/data/conference';
import { useStore } from '@/store';
import { space } from '@/theme';

export default function EventsScreen() {
  const dayId = useStore((s) => s.scheduleDayId);
  const setDay = useStore((s) => s.setScheduleDay);
  const [track, setTrack] = useState<string | null>(null);
  const { width } = useWindowDimensions();
  const pager = useRef<FlatList<ConferenceDay>>(null);
  const pageIndex = Math.max(0, days.findIndex((d) => d.id === dayId));

  const selectDay = useCallback(
    (id: string) => {
      setDay(id);
      const index = days.findIndex((d) => d.id === id);
      if (index >= 0) pager.current?.scrollToIndex({ index, animated: true });
    },
    [setDay],
  );

  const onPageScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / width);
    const next = days[index];
    if (next && next.id !== dayId) setDay(next.id);
  };

  const renderDay = ({ item }: { item: ConferenceDay }) => (
    <DaySessionsPage day={item} track={track} width={width} />
  );

  return (
    <ThemedScreen>
      <ScreenHeader
        eyebrow="Programme"
        title="Sessions"
        onBack={false}
        drawerMenu
        right={<BadgeHeaderActions />}
      />
      <DaySelector days={days} selectedId={dayId} onSelect={selectDay} />
      <TrackFilter value={track} onChange={setTrack} />
      <FlatList
        ref={pager}
        data={days}
        keyExtractor={(d) => d.id}
        extraData={track}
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

function DaySessionsPage({
  day,
  track,
  width,
}: {
  day: ConferenceDay;
  track: string | null;
  width: number;
}) {
  const filtered = useMemo(() => {
    const list = sessionsForDay(day.id);
    if (!track) return list;
    return list.filter((s) => s.track === track);
  }, [day.id, track]);

  const overlapIds = useMemo(() => overlappingSessionIdsForDay(day.id), [day.id]);
  const sectionTitle = track ? `${day.label} · ${track}` : `${day.label} · All tracks`;

  return (
    <View style={{ width, flex: 1 }}>
      <ScrollView
        nestedScrollEnabled
        contentContainerStyle={{ paddingHorizontal: space.lg, paddingBottom: space.xxl, gap: space.md }}
        showsVerticalScrollIndicator={false}
      >
        <SectionLabel>{sectionTitle}</SectionLabel>
        {filtered.length === 0 ? (
          <EmptyState
            icon={CalendarOff}
            title="No sessions"
            subtitle="Swipe to another day or clear the track filter."
          />
        ) : (
          filtered.map((session) => (
            <SessionCard key={session.id} session={session} compact hasOverlap={overlapIds.has(session.id)} />
          ))
        )}
      </ScrollView>
    </View>
  );
}
