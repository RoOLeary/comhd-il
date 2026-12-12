import { Pressable, Text, View } from 'react-native';

import { radius, size, space, type, useThemedStyles } from '@/theme';

export type NetworkTabId = 'scanned' | 'connections' | 'meetings' | 'companies';

const TABS: { id: NetworkTabId; label: string }[] = [
  { id: 'scanned', label: 'Scanned' },
  { id: 'connections', label: 'Connect' },
  { id: 'meetings', label: 'Meet' },
  { id: 'companies', label: 'Companies' },
];

type Props = {
  selectedId: NetworkTabId;
  onSelect: (id: NetworkTabId) => void;
};

export function NetworkTabs({ selectedId, onSelect }: Props) {
  const styles = useThemedStyles((c) => ({
    wrap: { paddingHorizontal: space.lg, paddingTop: space.xs, paddingBottom: space.md },
    track: {
      flexDirection: 'row' as const,
      backgroundColor: c.tint,
      borderRadius: radius.field,
      borderWidth: size.hairline,
      borderColor: c.line,
      padding: space.xxs,
      gap: space.xxs,
    },
    segment: {
      flex: 1,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      paddingVertical: space.sm,
      borderRadius: radius.input,
      minHeight: size.pillHeightSm,
    },
    selected: { backgroundColor: c.white },
    label: { ...type.pillSm, color: c.slate, textAlign: 'center' as const },
    labelOn: { color: c.navy },
  }));

  return (
    <View style={styles.wrap}>
      <View style={styles.track} accessibilityRole="tablist">
        {TABS.map((tab) => {
          const selected = tab.id === selectedId;
          return (
            <Pressable
              key={tab.id}
              onPress={() => onSelect(tab.id)}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              style={[styles.segment, selected && styles.selected]}
            >
              <Text style={[styles.label, selected && styles.labelOn]} numberOfLines={1}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
