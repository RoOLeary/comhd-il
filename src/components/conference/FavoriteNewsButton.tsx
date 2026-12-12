import { Bookmark } from 'lucide-react-native';

import { PressableScale } from '@/components/ui/PressableScale';
import { useIsFavoriteNews, useStore } from '@/store';
import { icon, radius, size, useColors, useThemedStyles } from '@/theme';

type Props = {
  articleId: string;
  variant?: 'header' | 'compact';
};

export function FavoriteNewsButton({ articleId, variant = 'header' }: Props) {
  const c = useColors();
  const isFavorite = useIsFavoriteNews(articleId);
  const toggleFavorite = useStore((s) => s.toggleFavoriteNews);
  const compact = variant === 'compact';

  const styles = useThemedStyles((palette) => ({
    btn: {
      width: compact ? size.iconButtonSm : size.iconButton,
      height: compact ? size.iconButtonSm : size.iconButton,
      borderRadius: radius.pill,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      borderWidth: size.hairline,
      backgroundColor: isFavorite ? palette.blueLight : palette.white,
      borderColor: isFavorite ? palette.blue : palette.line,
    },
  }));

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={isFavorite ? 'Remove from saved news' : 'Save this story'}
      accessibilityState={{ selected: isFavorite }}
      onPress={() => toggleFavorite(articleId)}
      pressedBg={c.blueLight}
      style={styles.btn}
    >
      <Bookmark
        size={compact ? icon.sm : icon.md}
        color={isFavorite ? c.blue : c.slate}
        fill={isFavorite ? c.blue : 'none'}
        strokeWidth={icon.strokeWidth}
      />
    </PressableScale>
  );
}
