import { DrawerActions } from '@react-navigation/native';
import { DrawerStatusContext } from '@react-navigation/drawer';
import { useNavigation } from 'expo-router';
import { useContext, useEffect } from 'react';
import Animated, { interpolate, interpolateColor, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { PressableScale } from '@/components/ui';
import { motion, radius, size, useColors, useThemedStyles } from '@/theme';

const LINE_W = 18;
const LINE_H = 2;
const LINE_GAP = 5;

export function DrawerMenuButton() {
  const navigation = useNavigation('/(drawer)');
  const status = useContext(DrawerStatusContext);
  const open = status === 'open';
  const c = useColors();
  const progress = useSharedValue(open ? 1 : 0);

  const styles = useThemedStyles((palette) => ({
    button: {
      width: size.iconButton,
      height: size.iconButton,
      borderRadius: radius.pill,
      borderWidth: size.hairline,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
    },
    stack: { width: LINE_W, height: LINE_GAP * 2 + LINE_H, justifyContent: 'center' as const },
    line: {
      position: 'absolute' as const,
      left: 0,
      width: LINE_W,
      height: LINE_H,
      borderRadius: LINE_H,
      backgroundColor: palette.navy,
    },
  }));

  useEffect(() => {
    progress.set(withTiming(open ? 1 : 0, { duration: motion.toggleMs }));
  }, [open, progress]);

  const shellStyle = useAnimatedStyle(() => {
    const t = progress.get();
    return {
      backgroundColor: interpolateColor(t, [0, 1], [c.white, c.blue]),
      borderColor: interpolateColor(t, [0, 1], [c.line, c.blue]),
    };
  });

  const topStyle = useAnimatedStyle(() => {
    const t = progress.get();
    return {
      backgroundColor: interpolateColor(t, [0, 1], [c.navy, c.inverse]),
      transform: [
        { translateY: interpolate(t, [0, 1], [-LINE_GAP, 0]) },
        { rotate: `${interpolate(t, [0, 1], [0, 45])}deg` },
      ],
    };
  });

  const midStyle = useAnimatedStyle(() => {
    const t = progress.get();
    return {
      backgroundColor: interpolateColor(t, [0, 1], [c.navy, c.inverse]),
      opacity: interpolate(t, [0, 1], [1, 0]),
      transform: [{ scaleX: interpolate(t, [0, 1], [1, 0.4]) }],
    };
  });

  const botStyle = useAnimatedStyle(() => {
    const t = progress.get();
    return {
      backgroundColor: interpolateColor(t, [0, 1], [c.navy, c.inverse]),
      transform: [
        { translateY: interpolate(t, [0, 1], [LINE_GAP, 0]) },
        { rotate: `${interpolate(t, [0, 1], [0, -45])}deg` },
      ],
    };
  });

  const toggle = () => {
    if ('toggleDrawer' in navigation && typeof navigation.toggleDrawer === 'function') {
      navigation.toggleDrawer();
      return;
    }
    navigation.dispatch(DrawerActions.toggleDrawer());
  };

  return (
    <PressableScale
      onPress={toggle}
      pressedBg={open ? c.blueDark : c.tint}
      accessibilityRole="button"
      accessibilityLabel={open ? 'Close menu' : 'Open menu'}
      accessibilityState={{ expanded: open }}
    >
      <Animated.View style={[styles.button, shellStyle]}>
        <Animated.View style={styles.stack}>
          <Animated.View style={[styles.line, topStyle]} />
          <Animated.View style={[styles.line, midStyle]} />
          <Animated.View style={[styles.line, botStyle]} />
        </Animated.View>
      </Animated.View>
    </PressableScale>
  );
}
