import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { Extrapolation, interpolate, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue, type SharedValue } from 'react-native-reanimated';

import { PressableScale, SectionLabel } from '@/components/ui';
import type { LoungeStory } from '@/data/conference';
import { space, type, useThemedStyles } from '@/theme';

const CARD_WIDTH = 220;
const ITEM_GAP = space.xs;
const H_PAD = space.md;

type Props = {
  stories: LoungeStory[];
};

export function LoungeStoryCarousel({ stories }: Props) {
  const scrollX = useSharedValue(0);
  const stride = CARD_WIDTH + ITEM_GAP;

  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollX.set(e.contentOffset.x);
    },
  });

  if (!stories.length) return null;

  return (
    <View style={styles.wrap} collapsable={false}>
      <View style={styles.label}>
        <SectionLabel>Stories</SectionLabel>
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
        {stories.map((story, index) => (
          <StoryCard
            key={story.id}
            story={story}
            index={index}
            scrollX={scrollX}
            stride={stride}
            trailingGap={index < stories.length - 1 ? ITEM_GAP : 0}
          />
        ))}
      </Animated.ScrollView>
    </View>
  );
}

function StoryCard({
  story,
  index,
  scrollX,
  stride,
  trailingGap,
}: {
  story: LoungeStory;
  index: number;
  scrollX: SharedValue<number>;
  stride: number;
  trailingGap: number;
}) {
  const styles = useThemedStyles((palette) => ({
    card: {
      minHeight: 168,
      padding: space.md,
      justifyContent: 'flex-end' as const,
      gap: space.xs,
      borderRadius: 20,
    },
    ink: { backgroundColor: palette.navy },
    accent: { backgroundColor: palette.blue },
    kicker: { ...type.overline, color: palette.whiteA80 },
    title: { ...type.bodySemibold, color: palette.inverse },
    summary: { ...type.caption, color: palette.whiteA85 },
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
        onPress={() => router.push(story.href as never)}
        accessibilityRole="button"
        accessibilityLabel={story.title}
      >
        <View style={[styles.card, story.tone === 'ink' ? styles.ink : styles.accent]}>
          <Text style={styles.kicker}>{story.kicker}</Text>
          <Text style={styles.title} numberOfLines={3}>
            {story.title}
          </Text>
          <Text style={styles.summary} numberOfLines={2}>
            {story.summary}
          </Text>
        </View>
      </PressableScale>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: space.sm },
  label: { paddingHorizontal: H_PAD, paddingTop: space.md },
  track: { paddingHorizontal: H_PAD, paddingBottom: space.xxs },
});
