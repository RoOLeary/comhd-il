import { Pressable, ScrollView, Text } from 'react-native';

import type { Category } from '@/store/types';
import { radius, space, type, useThemedStyles } from '@/theme';

type Props = {
  categories: Category[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
};

export function CategoryRail({ categories, selectedId, onSelect }: Props) {
  const active = selectedId ?? 'all';
  const styles = useThemedStyles((c) => ({
    track: { gap: space.xs, paddingHorizontal: space.lg, alignItems: 'center' },
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: space.xs,
      paddingHorizontal: space.md,
      paddingVertical: space.sm,
      borderRadius: radius.pill,
      borderWidth: 1,
      borderColor: c.line,
      backgroundColor: c.white,
    },
    chipSelected: {
      backgroundColor: c.blueLight,
      borderColor: c.blue,
    },
    chipPressed: { opacity: 0.88 },
    emoji: { fontSize: 12 },
    label: { color: c.slate },
    labelSelected: { color: c.blue },
  }));

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.track}>
      {categories.map((cat) => {
        const selected = active === cat.id;
        return (
          <Pressable
            key={cat.id}
            onPress={() => onSelect(cat.id === 'all' ? null : cat.id)}
            accessibilityRole="button"
            accessibilityLabel={cat.label}
            accessibilityState={{ selected }}
            style={({ pressed }) => [styles.chip, selected && styles.chipSelected, pressed && styles.chipPressed]}
          >
            <Text style={styles.emoji}>{cat.emoji}</Text>
            <Text style={[type.pillSm, selected ? styles.labelSelected : styles.label]}>{cat.label}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}