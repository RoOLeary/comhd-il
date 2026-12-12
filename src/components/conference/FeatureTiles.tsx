import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  type SharedValue,
} from 'react-native-reanimated';

import type { FeatureTile } from '@/data/conference';
import { PressableScale, SectionLabel } from '@/components/ui';
import { radius, size, space, type, useThemedStyles } from '@/theme';

const CARD_WIDTH = 168;
const ITEM_GAP = space.xs;
const H_PAD = space.md;

type Props = {
  title: string;
  tiles: FeatureTile[];
};

export function FeatureTiles({ title, tiles }: Props) {
  const scrollX = useSharedValue(0);
  const stride = CARD_WIDTH + ITEM_GAP;

  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollX.set(e.contentOffset.x);
    },
  });

  if (!tiles.length) return null;

  return (
    <View style={styles.wrap} collapsable={false}>
      <View style={styles.label}>
        <SectionLabel>{title}</SectionLabel>
      </View>
      <Animated.ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={stride}
        contentContainerStyle={styles.track}
        onScroll={onScroll}
        scrollEventThrottle={16}
      >
        {tiles.map((tile, index) => (
          <FeatureTileCard
            key={tile.id}
            tile={tile}
            index={index}
            scrollX={scrollX}
            stride={stride}
            trailingGap={index < tiles.length - 1 ? ITEM_GAP : 0}
          />
        ))}
      </Animated.ScrollView>
    </View>
  );
}

function FeatureTileCard({
  tile,
  index,
  scrollX,
  stride,
  trailingGap,
}: {
  tile: FeatureTile;
  index: number;
  scrollX: SharedValue<number>;
  stride: number;
  trailingGap: number;
}) {
  const styles = useThemedStyles((palette) => ({
    tile: {
      minHeight: 108,
      borderRadius: radius.card,
      padding: space.md,
      gap: space.xs,
      justifyContent: 'flex-end' as const,
      borderWidth: size.hairline,
    },
    accent: {
      backgroundColor: palette.blueLight,
      borderColor: palette.blue,
    },
    ink: {
      backgroundColor: palette.white,
      borderColor: palette.line,
    },
    title: { ...type.bodySemibold, color: palette.navy },
    sub: { ...type.caption, color: palette.slate },
  }));

  const animStyle = useAnimatedStyle(() => {
    const input = [(index - 1) * stride, index * stride, (index + 1) * stride];
    const scale = interpolate(scrollX.get(), input, [0.97, 1, 0.97], Extrapolation.CLAMP);
    const opacity = interpolate(scrollX.get(), input, [0.88, 1, 0.88], Extrapolation.CLAMP);
    return { transform: [{ scale }], opacity };
  });

  return (
    <Animated.View style={[{ width: CARD_WIDTH, marginRight: trailingGap }, animStyle]}>
      <PressableScale
        onPress={() => router.push(tile.route as never)}
        style={[styles.tile, tile.tone === 'accent' ? styles.accent : styles.ink]}
        accessibilityRole="button"
        accessibilityLabel={tile.title}
      >
        <Text style={styles.title}>{tile.title}</Text>
        <Text style={styles.sub}>{tile.subtitle}</Text>
      </PressableScale>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: space.sm },
  label: { paddingHorizontal: H_PAD },
  track: { paddingHorizontal: H_PAD, paddingBottom: space.xxs },
});
