import { router } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Text, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  type SharedValue,
} from 'react-native-reanimated';

import { DrawerMenuButton } from '@/components/nav/DrawerMenuButton';
import { avatarSize, font, icon, size, space, type, useThemedStyles } from '@/theme';

import { IconButton } from './IconButton';

const TITLE_SIZE_REST = 16;
const TITLE_SIZE_SCROLLED = 20;
const TITLE_LINE_REST = 20;
const TITLE_LINE_SCROLLED = 24;
const COLLAPSE_SCROLL = 72;

type Props = {
  eyebrow?: string;
  title: string;
  /** Shown in place of `title` once the sticky header collapses on scroll. */
  scrolledTitle?: string;
  /** Set to `false` for top-level screens. Defaults to `router.back`. */
  onBack?: (() => void) | false;
  right?: ReactNode;
  /** Pin at top; pass with `scrollY` for eyebrow collapse on scroll. */
  sticky?: boolean;
  scrollY?: SharedValue<number>;
  /** Fades in on the leading edge as the eyebrow collapses. */
  scrollLeading?: ReactNode;
  /** Fades/scales in `right` as the eyebrow collapses (e.g. badge actions on home). */
  scrollFadeRight?: boolean;
  /** Expanded width when `scrollFadeRight` is set (defaults to one icon button). */
  scrollFadeRightWidth?: number;
  /** Nudge the title block slightly right as `scrollLeading` appears. */
  scrollShiftTitle?: boolean;
  /** Scale title type up slightly as the header collapses on scroll. */
  scrollGrowTitle?: boolean;
  /** Hamburger to open the app drawer (top-level tab screens). */
  drawerMenu?: boolean;
};

export function ScreenHeader({
  eyebrow,
  title,
  scrolledTitle,
  onBack,
  right,
  sticky,
  scrollY,
  scrollLeading,
  scrollFadeRight,
  scrollFadeRightWidth = size.iconButton,
  scrollShiftTitle,
  scrollGrowTitle,
  drawerMenu,
}: Props) {
  const styles = useThemedStyles((c) => ({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: space.md,
      paddingHorizontal: space.lg,
      paddingVertical: space.sm,
    },
    sticky: {
      paddingTop: space.xs,
      backgroundColor: c.surface,
      borderBottomWidth: size.hairline,
      borderBottomColor: c.line,
      zIndex: 10,
    },
    leading: { flexDirection: 'row' as const, alignItems: 'center' as const, flex: 1, minWidth: 0, gap: space.md },
    leadingSlot: { overflow: 'hidden' as const, alignItems: 'center' as const, justifyContent: 'center' as const },
    titles: { flex: 1, minWidth: 0 },
    titleStack: { justifyContent: 'center' as const, minHeight: type.greeting.lineHeight },
    eyebrow: { ...type.caption, color: c.slate, overflow: 'hidden' },
    title: { ...type.headerTitle, color: c.navy },
    restTitle: { ...type.greeting, color: c.navy },
    scrolledTitleAbs: { position: 'absolute' as const, left: 0, right: 0, bottom: 0 },
    rightSlot: {
      overflow: 'hidden' as const,
      alignItems: 'center' as const, justifyContent: 'center' as const,
    },
  }));

  const leadingSize = scrollLeading ? avatarSize.sm : size.iconButtonSm;

  const leadingSlotStyle = useAnimatedStyle(() => {
    if (!scrollY || !scrollLeading) return { width: 0, opacity: 0, marginRight: 0 };
    const t = interpolate(scrollY.get(), [0, COLLAPSE_SCROLL], [0, 1], Extrapolation.CLAMP);
    return {
      width: interpolate(t, [0, 1], [0, leadingSize]),
      opacity: t,
      marginRight: interpolate(t, [0, 1], [0, space.sm]),
      transform: [{ scale: interpolate(t, [0, 1], [0.85, 1]) }],
    };
  });

  const eyebrowStyle = useAnimatedStyle(() => {
    if (!scrollY || !eyebrow) return {};
    const t = interpolate(scrollY.get(), [0, COLLAPSE_SCROLL], [0, 1], Extrapolation.CLAMP);
    return {
      opacity: 1 - t,
      maxHeight: interpolate(t, [0, 1], [18, 0]),
      marginBottom: interpolate(t, [0, 1], [2, 0]),
      transform: [{ translateY: interpolate(t, [0, 1], [0, -4]) }],
    };
  });

  const titlesShiftStyle = useAnimatedStyle(() => {
    if (!scrollY || !scrollLeading || !scrollShiftTitle) return {};
    const t = interpolate(scrollY.get(), [0, COLLAPSE_SCROLL], [0, 1], Extrapolation.CLAMP);
    return {
      transform: [{ translateX: interpolate(t, [0, 1], [0, space.xs]) }],
    };
  });

  const titleStyle = useAnimatedStyle(() => {
    if (!scrollY || !scrollGrowTitle || scrolledTitle) return {};
    const t = interpolate(scrollY.get(), [0, COLLAPSE_SCROLL], [0, 1], Extrapolation.CLAMP);
    return {
      fontSize: interpolate(t, [0, 1], [TITLE_SIZE_REST, TITLE_SIZE_SCROLLED]),
      lineHeight: interpolate(t, [0, 1], [TITLE_LINE_REST, TITLE_LINE_SCROLLED]),
    };
  });

  const restTitleStyle = useAnimatedStyle(() => {
    if (!scrollY || !scrolledTitle) return {};
    const t = interpolate(scrollY.get(), [0, COLLAPSE_SCROLL], [0, 1], Extrapolation.CLAMP);
    return {
      opacity: 1 - t,
      transform: [{ translateY: interpolate(t, [0, 1], [0, -4]) }],
    };
  });

  const scrolledTitleStyle = useAnimatedStyle(() => {
    if (!scrollY || !scrolledTitle) return { opacity: 0 };
    const t = interpolate(scrollY.get(), [0, COLLAPSE_SCROLL], [0, 1], Extrapolation.CLAMP);
    return {
      opacity: t,
      transform: [{ translateY: interpolate(t, [0, 1], [4, 0]) }],
    };
  });

  const rightSlotStyle = useAnimatedStyle(() => {
    if (!scrollY || !scrollFadeRight) return { width: 0, opacity: 0, transform: [{ scale: 0.85 }] };
    const t = interpolate(scrollY.get(), [0, COLLAPSE_SCROLL], [0, 1], Extrapolation.CLAMP);
    return {
      width: interpolate(t, [0, 1], [0, scrollFadeRightWidth]),
      opacity: t,
      transform: [{ scale: interpolate(t, [0, 1], [0.85, 1]) }],
    };
  });

  const trailing =
    right || drawerMenu ? (
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.xs }}>
        {right}
        {drawerMenu ? <DrawerMenuButton /> : null}
      </View>
    ) : null;

  const rightNode =
    trailing && scrollY && scrollFadeRight ? (
      <Animated.View style={[styles.rightSlot, rightSlotStyle]} pointerEvents="box-none">
        {trailing}
      </Animated.View>
    ) : (
      trailing
    );

  const titleNode =
    scrollY && scrolledTitle ? (
      <View style={styles.titleStack}>
        <Animated.Text style={[styles.restTitle, restTitleStyle]} numberOfLines={1} accessibilityRole="header">
          {title}
        </Animated.Text>
        <Animated.Text
          style={[
            styles.title,
            { fontFamily: font.semibold, fontSize: TITLE_SIZE_SCROLLED, lineHeight: TITLE_LINE_SCROLLED },
            styles.scrolledTitleAbs,
            scrolledTitleStyle,
          ]}
          numberOfLines={1}
          accessibilityRole="header"
        >
          {scrolledTitle}
        </Animated.Text>
      </View>
    ) : scrollY && scrollGrowTitle ? (
      <Animated.Text
        style={[styles.title, { fontFamily: font.semibold }, titleStyle]}
        numberOfLines={1}
        accessibilityRole="header"
      >
        {title}
      </Animated.Text>
    ) : (
      <Text style={styles.title} numberOfLines={1} accessibilityRole="header">
        {title}
      </Text>
    );

  return (
    <View style={[styles.row, sticky && styles.sticky]}>
      <View style={[styles.leading, scrollLeading ? { gap: 0 } : null]}>
        {onBack !== false ? (
          <IconButton
            icon={ChevronLeft}
            strokeWidth={icon.strokeWidthInline}
            accessibilityLabel="Back"
            onPress={onBack ?? (() => router.back())}
          />
        ) : null}
        {scrollLeading && scrollY ? (
          <Animated.View style={[styles.leadingSlot, leadingSlotStyle]} pointerEvents="box-none">
            {scrollLeading}
          </Animated.View>
        ) : null}
        <Animated.View style={[styles.titles, titlesShiftStyle]}>
          {eyebrow ? (
            scrollY ? (
              <Animated.Text style={[styles.eyebrow, eyebrowStyle]} numberOfLines={1}>
                {eyebrow}
              </Animated.Text>
            ) : (
              <Text style={styles.eyebrow} numberOfLines={1}>
                {eyebrow}
              </Text>
            )
          ) : null}
          {titleNode}
        </Animated.View>
      </View>
      {rightNode}
    </View>
  );
}
