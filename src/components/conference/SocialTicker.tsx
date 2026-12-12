import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import type { SocialTick } from '@/data/conference';
import { lightPalette, motion, radius, size, space, type, useReduceMotion, useThemedStyles } from '@/theme';

type Props = {
  ticks: SocialTick[];
};

function TickItems({ ticks, onWidth }: { ticks: SocialTick[]; onWidth?: (w: number) => void }) {
  const styles = useThemedStyles((palette) => ({
    row: { flexDirection: 'row' as const, alignItems: 'center' as const, paddingVertical: space.sm },
    item: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.sm, paddingHorizontal: space.md },
    handle: { ...type.micro, color: palette.blue },
    text: { ...type.caption, color: lightPalette.white },
    tag: {
      ...type.micro,
      color: lightPalette.white,
      paddingHorizontal: space.sm,
      paddingVertical: space.xxs,
      borderRadius: radius.pill,
      backgroundColor: palette.blueDark,
      overflow: 'hidden' as const,
    },
    dot: { width: 3, height: 3, borderRadius: 2, backgroundColor: lightPalette.whiteA20 },
  }));

  return (
    <View
      style={styles.row}
      onLayout={onWidth ? (e) => onWidth(e.nativeEvent.layout.width) : undefined}
    >
      {ticks.map((tick, i) => (
        <View key={`${tick.id}-${i}`} style={styles.item}>
          {i > 0 ? <View style={styles.dot} /> : null}
          <Text style={styles.handle}>{tick.handle}</Text>
          <Text style={styles.text}>{tick.text}</Text>
          <Text style={styles.tag}>{tick.tag}</Text>
        </View>
      ))}
    </View>
  );
}

export function SocialTicker({ ticks }: Props) {
  const reduceMotion = useReduceMotion();
  const x = useSharedValue(0);
  const pulse = useSharedValue(1);
  const [width, setWidth] = useState(0);

  const styles = useThemedStyles((palette) => ({
    wrap: {
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      overflow: 'hidden' as const,
      borderTopWidth: size.hairline,
      borderBottomWidth: size.hairline,
      borderColor: lightPalette.navy,
      backgroundColor: lightPalette.navy,
    },
    live: {
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      gap: space.xs,
      paddingLeft: space.md,
      paddingRight: space.sm,
      zIndex: 1,
    },
    liveDot: {
      width: 7,
      height: 7,
      borderRadius: 4,
      backgroundColor: palette.success,
    },
    liveLabel: { ...type.micro, color: lightPalette.white },
    marquee: { flex: 1, overflow: 'hidden' as const },
    track: { flexDirection: 'row' as const },
  }));

  useEffect(() => {
    if (reduceMotion || width <= 0) {
      cancelAnimation(x);
      x.set(0);
      return;
    }
    x.set(0);
    x.set(withRepeat(withTiming(-width, { duration: Math.max(16000, width * 22), easing: Easing.linear }), -1, false));
    return () => cancelAnimation(x);
  }, [reduceMotion, width, x]);

  useEffect(() => {
    if (reduceMotion) {
      cancelAnimation(pulse);
      pulse.set(1);
      return;
    }
    pulse.set(withRepeat(withTiming(0.35, { duration: motion.breatheMs, easing: Easing.inOut(Easing.ease) }), -1, true));
    return () => cancelAnimation(pulse);
  }, [pulse, reduceMotion]);

  const anim = useAnimatedStyle(() => ({ transform: [{ translateX: x.get() }] }));
  const pulseStyle = useAnimatedStyle(() => ({ opacity: pulse.get() }));

  if (!ticks.length) return null;

  return (
    <View style={styles.wrap} accessibilityRole="text" accessibilityLabel="Live social posts">
      <View style={styles.live} accessibilityLabel="Live">
        <Animated.View style={[styles.liveDot, pulseStyle]} />
        <Text style={styles.liveLabel}>Live</Text>
      </View>
      <View style={styles.marquee}>
        <Animated.View style={[styles.track, anim]}>
          <TickItems ticks={ticks} onWidth={setWidth} />
          <TickItems ticks={ticks} />
        </Animated.View>
      </View>
    </View>
  );
}
