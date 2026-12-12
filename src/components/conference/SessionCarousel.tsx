import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { Extrapolation, interpolate, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue, type SharedValue } from 'react-native-reanimated';

import { Card, PressableScale, SectionLabel } from '@/components/ui';
import type { ConferenceSession } from '@/data/conference';
import { formatSessionTime } from '@/data/conference';
import { space, type, useThemedStyles } from '@/theme';

import { TalkImage } from './TalkImage';

const CARD_WIDTH = 200;
const ITEM_GAP = space.xs;
const H_PAD = space.md;

type Props = {
  title: string;
  sessions: ConferenceSession[];
};

export function SessionCarousel({ title, sessions }: Props) {
  const scrollX = useSharedValue(0);
  const stride = CARD_WIDTH + ITEM_GAP;

  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollX.set(e.contentOffset.x);
    },
  });

  if (!sessions.length) return null;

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
        {sessions.map((session, index) => (
          <SessionCarouselCard
            key={session.id}
            session={session}
            index={index}
            scrollX={scrollX}
            stride={stride}
            trailingGap={index < sessions.length - 1 ? ITEM_GAP : 0}
          />
        ))}
      </Animated.ScrollView>
    </View>
  );
}

function SessionCarouselCard({
  session,
  index,
  scrollX,
  stride,
  trailingGap,
}: {
  session: ConferenceSession;
  index: number;
  scrollX: SharedValue<number>;
  stride: number;
  trailingGap: number;
}) {
  const styles = useThemedStyles((palette) => ({
    card: { padding: space.sm, gap: space.xs },
    title: { ...type.bodySemibold, color: palette.navy },
    meta: { ...type.caption, color: palette.slate },
  }));

  const animStyle = useAnimatedStyle(() => {
    const input = [(index - 1) * stride, index * stride, (index + 1) * stride];
    const scale = interpolate(scrollX.get(), input, [0.97, 1, 0.97], Extrapolation.CLAMP);
    const opacity = interpolate(scrollX.get(), input, [0.88, 1, 0.88], Extrapolation.CLAMP);
    return { transform: [{ scale }], opacity };
  });

  const time = formatSessionTime(session.startAt);

  return (
    <Animated.View style={[{ width: CARD_WIDTH, marginRight: trailingGap }, animStyle]}>
      <PressableScale
        onPress={() => router.push(`/event/${session.id}`)}
        accessibilityRole="button"
        accessibilityLabel={session.title}
      >
        <Card style={styles.card}>
          <TalkImage session={session} height={108} compact />
          <Text style={styles.title} numberOfLines={2}>
            {session.title}
          </Text>
          <Text style={styles.meta} numberOfLines={1}>
            {time} · {session.room}
          </Text>
          <Text style={styles.meta} numberOfLines={1}>
            {session.speakers.slice(0, 2).join(', ')}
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
