import { Pressable, Text, View } from 'react-native';

import type { ConferenceDay } from '@/data/conference';
import { radius, shadowCard, size, space, type, useThemedStyles } from '@/theme';

type Props = {
  days: ConferenceDay[];
  selectedId: string;
  onSelect: (id: string) => void;
};

function formatDayChip(date: string) {
  const d = new Date(`${date}T12:00:00`);
  return {
    weekday: d.toLocaleDateString(undefined, { weekday: 'short' }),
    calendar: d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
  };
}

export function DaySelector({ days, selectedId, onSelect }: Props) {
  const styles = useThemedStyles((c) => ({
    wrap: {
      paddingHorizontal: space.lg,
      paddingTop: space.xs,
      paddingBottom: space.md,
    },
    track: {
      flexDirection: 'row',
      alignItems: 'stretch',
      backgroundColor: c.tint,
      borderRadius: radius.field,
      borderWidth: size.hairline,
      borderColor: c.line,
      padding: space.xxs,
      gap: space.xxs,
    },
    segment: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: space.sm,
      paddingHorizontal: space.xs,
      borderRadius: radius.input,
      minHeight: size.pillHeightSm,
    },
    segmentSelected: {
      backgroundColor: c.white,
      ...shadowCard,
    },
    segmentPressed: { opacity: 0.92 },
    weekday: { ...type.pillSm, lineHeight: 17, color: c.slate },
    weekdaySelected: { color: c.navy },
    date: { ...type.microRegular, lineHeight: 14, color: c.disabled },
    dateSelected: { color: c.slate },
  }));

  return (
    <View style={styles.wrap}>
      <View style={styles.track} accessibilityRole="tablist">
        {days.map((day) => {
          const selected = day.id === selectedId;
          const { weekday, calendar } = formatDayChip(day.date);
          return (
            <Pressable
              key={day.id}
              onPress={() => onSelect(day.id)}
              accessibilityRole="tab"
              accessibilityLabel={`${day.label}, ${weekday} ${calendar}`}
              accessibilityState={{ selected }}
              style={({ pressed }) => [
                styles.segment,
                selected && styles.segmentSelected,
                pressed && !selected && styles.segmentPressed,
              ]}
            >
              <Text style={[styles.weekday, selected && styles.weekdaySelected]} numberOfLines={1}>
                {weekday}
              </Text>
              <Text style={[styles.date, selected && styles.dateSelected]} numberOfLines={1}>
                {calendar}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}