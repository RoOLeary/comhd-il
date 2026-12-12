import { Heart } from 'lucide-react-native';
import { Text } from 'react-native';

import { PressableScale } from '@/components/ui/PressableScale';
import { useIsFavoriteSession, useStore } from '@/store';
import { icon, radius, size, space, type, useColors, useThemedStyles } from '@/theme';

type Props = {
  sessionId: string;
  /** Larger tap target for the session header. */
  variant?: 'header' | 'inline';
};

export function FavoriteSessionButton({ sessionId, variant = 'header' }: Props) {
  const c = useColors();
  const isFavorite = useIsFavoriteSession(sessionId);
  const toggleFavorite = useStore((s) => s.toggleFavoriteSession);
  const header = variant === 'header';

  const styles = useThemedStyles((palette) => ({
    headerBtn: {
      width: size.iconButton,
      height: size.iconButton,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: size.hairline,
    },
    inline: {
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      alignSelf: 'flex-start' as const,
      gap: space.sm,
      paddingHorizontal: space.md,
      paddingVertical: space.sm,
      borderRadius: radius.pill,
      borderWidth: size.hairline,
    },
    inlineLabelSaved: { ...type.captionMedium, color: palette.blue },
    inlineLabelIdle: { ...type.captionMedium, color: palette.slate },
  }));

  const label = isFavorite ? 'Saved to your schedule' : 'Save to your schedule';

  if (header) {
    return (
      <PressableScale
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ selected: isFavorite }}
        onPress={() => toggleFavorite(sessionId)}
        pressedBg={c.blueLight}
        style={[
          styles.headerBtn,
          {
            backgroundColor: isFavorite ? c.blueLight : c.white,
            borderColor: isFavorite ? c.blue : c.line,
          },
        ]}
      >
        <Heart
          size={icon.md}
          color={isFavorite ? c.blue : c.slate}
          fill={isFavorite ? c.blue : 'none'}
          strokeWidth={icon.strokeWidth}
        />
      </PressableScale>
    );
  }

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: isFavorite }}
      onPress={() => toggleFavorite(sessionId)}
      pressedBg={c.blueLight}
      style={[
        styles.inline,
        {
          backgroundColor: isFavorite ? c.blueLight : c.tint,
          borderColor: isFavorite ? c.blue : c.line,
        },
      ]}
    >
      <Heart
        size={icon.sm}
        color={isFavorite ? c.blue : c.slate}
        fill={isFavorite ? c.blue : 'none'}
        strokeWidth={icon.strokeWidth}
      />
      <Text style={isFavorite ? styles.inlineLabelSaved : styles.inlineLabelIdle}>
        {isFavorite ? 'Saved' : 'Save session'}
      </Text>
    </PressableScale>
  );
}