import { useRef } from 'react';
import { StyleSheet, Text, View, type LayoutChangeEvent } from 'react-native';

import { colors, font, radius, space } from '@/theme';

type Props = {
  onReady?: () => void;
};

export function AppBootSplash({ onReady }: Props) {
  const ready = useRef(false);

  const onLayout = (_e: LayoutChangeEvent) => {
    if (ready.current) return;
    ready.current = true;
    onReady?.();
  };

  return (
    <View style={styles.container} onLayout={onLayout}>
      <View style={styles.mark}>
        <Text style={styles.glyph}>◆</Text>
      </View>
      <Text style={styles.caption}>Loading</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.md,
  },
  mark: {
    width: 72,
    height: 72,
    borderRadius: radius.card,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glyph: { fontSize: 28, color: colors.inverse, fontFamily: font.bold },
  caption: { fontFamily: font.medium, fontSize: 13, color: colors.slate, letterSpacing: 1 },
});