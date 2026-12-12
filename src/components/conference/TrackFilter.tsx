import { Pressable, ScrollView, Text, View } from 'react-native';

import { tracks } from '@/data/conference';
import { radius, shadowCard, size, space, type, useThemedStyles } from '@/theme';

type Props = {
  value: string | null;
  onChange: (track: string | null) => void;
};

const OPTIONS: { id: string | null; label: string }[] = [
  { id: null, label: 'All' },
  ...tracks.map((t) => ({ id: t, label: t })),
];

export function TrackFilter({ value, onChange }: Props) {
  const styles = useThemedStyles((c) => ({
    outer: {
      paddingTop: space.xs,
      paddingBottom: space.md,
    },
    scroll: {
      paddingHorizontal: space.lg,
      gap: space.sm,
      alignItems: 'center',
    },
    chip: {
      flexShrink: 0,
      paddingHorizontal: space.md,
      paddingVertical: space.sm,
      borderRadius: radius.pill,
      borderWidth: size.hairline,
      borderColor: c.line,
      backgroundColor: c.white,
      maxWidth: 220,
    },
    chipSelected: {
      backgroundColor: c.white,
      borderColor: c.blue,
      ...shadowCard,
    },
    chipPressed: { opacity: 0.9 },
    label: { ...type.pillSm, lineHeight: 17, color: c.slate },
    labelSelected: { color: c.blue },
    padEnd: { width: space.xs },
  }));

  return (
    <View style={styles.outer}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
        accessibilityRole="tablist"
      >
        {OPTIONS.map((opt) => {
          const selected = value === opt.id;
          return (
            <Pressable
              key={opt.label}
              onPress={() => onChange(opt.id)}
              accessibilityRole="tab"
              accessibilityLabel={opt.id === null ? 'All tracks' : opt.label}
              accessibilityState={{ selected }}
              style={({ pressed }) => [
                styles.chip,
                selected && styles.chipSelected,
                pressed && !selected && styles.chipPressed,
              ]}
            >
              <Text style={[styles.label, selected && styles.labelSelected]} numberOfLines={1}>
                {opt.label}
              </Text>
            </Pressable>
          );
        })}
        <View style={styles.padEnd} />
      </ScrollView>
    </View>
  );
}