import { Mic } from 'lucide-react-native';
import { Image, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import type { ConferenceSession } from '@/data/conference';
import { icon, radius, space, type, useColors, useThemedStyles } from '@/theme';

import { talkPlaceholderColor } from './placeholders';

type Props = {
  session: Pick<ConferenceSession, 'id' | 'track' | 'title' | 'coverUrl'>;
  style?: StyleProp<ViewStyle>;
  height?: number;
  compact?: boolean;
};

export function TalkImage({ session, style, height = 168, compact }: Props) {
  const c = useColors();
  const fill = talkPlaceholderColor(session.id, session.track);
  const styles = useThemedStyles((palette) => ({
    box: {
      borderRadius: compact ? radius.input : radius.card,
      overflow: 'hidden' as const,
      backgroundColor: fill,
      borderWidth: 1,
      borderColor: palette.line,
    },
    placeholder: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: space.xs,
      padding: space.md,
    },
    iconWrap: {
      width: compact ? 40 : 56,
      height: compact ? 40 : 56,
      borderRadius: compact ? 20 : 28,
      backgroundColor: palette.whiteA80,
      alignItems: 'center',
      justifyContent: 'center',
    },
    track: { ...type.micro, color: palette.blue, textTransform: 'uppercase' as const, letterSpacing: 0.5 },
    title: {
      ...type.captionMedium,
      color: palette.navy,
      textAlign: 'center' as const,
      opacity: 0.85,
    },
    fill: { width: '100%', height: '100%' },
  }));

  const flat = StyleSheet.flatten(style);
  const h = typeof flat?.height === 'number' ? flat.height : height;

  if (session.coverUrl) {
    return (
      <View style={[styles.box, { height: h }, style]} accessibilityLabel={`${session.title} cover`}>
        <Image source={{ uri: session.coverUrl }} style={styles.fill} resizeMode="cover" />
      </View>
    );
  }

  return (
    <View
      style={[styles.box, { height: h }, style]}
      accessibilityRole="image"
      accessibilityLabel={`Session image placeholder for ${session.title}`}
    >
      <View style={styles.placeholder}>
        <View style={styles.iconWrap}>
          <Mic size={compact ? icon.sm : icon.lg} color={c.blue} strokeWidth={icon.strokeWidth} />
        </View>
        {!compact ? (
          <>
            <Text style={styles.track} numberOfLines={1}>
              {session.track}
            </Text>
            <Text style={styles.title} numberOfLines={2}>
              {session.title}
            </Text>
          </>
        ) : null}
      </View>
    </View>
  );
}