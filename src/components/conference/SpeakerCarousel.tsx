import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { Extrapolation, interpolate, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue, type SharedValue } from 'react-native-reanimated';

import { Avatar, Card, PressableScale, SectionLabel } from '@/components/ui';
import { companyById, type Speaker } from '@/data/directory';
import { space, type, useThemedStyles } from '@/theme';

const CARD_WIDTH = 168;
const ITEM_GAP = space.xs;
const H_PAD = space.md;

type Props = {
  title: string;
  speakers: Speaker[];
};

export function SpeakerCarousel({ title, speakers }: Props) {
  const scrollX = useSharedValue(0);
  const stride = CARD_WIDTH + ITEM_GAP;

  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollX.set(e.contentOffset.x);
    },
  });

  if (!speakers.length) return null;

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
        {speakers.map((speaker, index) => (
          <SpeakerCarouselCard
            key={speaker.id}
            speaker={speaker}
            index={index}
            scrollX={scrollX}
            stride={stride}
            trailingGap={index < speakers.length - 1 ? ITEM_GAP : 0}
          />
        ))}
      </Animated.ScrollView>
    </View>
  );
}

function SpeakerCarouselCard({
  speaker,
  index,
  scrollX,
  stride,
  trailingGap,
}: {
  speaker: Speaker;
  index: number;
  scrollX: SharedValue<number>;
  stride: number;
  trailingGap: number;
}) {
  const company = companyById(speaker.companyId);
  const styles = useThemedStyles((palette) => ({
    card: { padding: space.md, gap: space.sm, alignItems: 'center' as const, minHeight: 196 },
    name: { ...type.bodySemibold, color: palette.navy, textAlign: 'center' as const },
    meta: { ...type.caption, color: palette.slate, textAlign: 'center' as const },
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
        onPress={() => router.push(`/speaker/${speaker.id}`)}
        accessibilityRole="button"
        accessibilityLabel={speaker.name}
      >
        <Card style={styles.card}>
          <Avatar size="xl" name={speaker.name} accessibilityLabel={speaker.name} />
          <Text style={styles.name} numberOfLines={2}>
            {speaker.name}
          </Text>
          <Text style={styles.meta} numberOfLines={2}>
            {company?.name ?? speaker.title}
          </Text>
        </Card>
      </PressableScale>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: space.sm },
  label: { paddingHorizontal: H_PAD },
  track: { paddingHorizontal: H_PAD, paddingBottom: space.xxs },
});
