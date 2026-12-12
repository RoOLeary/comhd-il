import { router } from 'expo-router';
import { Text, View } from 'react-native';

import { FavoriteNewsButton } from '@/components/conference/FavoriteNewsButton';
import type { NewsArticle } from '@/data/conference';
import { PressableScale } from '@/components/ui';
import { card, shadowCard, size, space, type, useThemedStyles } from '@/theme';

type Props = {
  article: NewsArticle;
  variant?: 'default' | 'lead' | 'saved';
};

function formatWhen(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function NewsCard({ article, variant = 'default' }: Props) {
  const lead = variant === 'lead';
  const saved = variant === 'saved';
  const styles = useThemedStyles((palette) => ({
    card: {
      ...card,
      ...shadowCard,
      padding: lead ? space.xl : space.lg,
      gap: space.sm,
      backgroundColor: palette.white,
      borderColor: palette.line,
    },
    savedCard: {
      ...card,
      paddingVertical: space.md,
      paddingHorizontal: space.lg,
      gap: space.xs,
      backgroundColor: palette.white,
      borderColor: palette.line,
    },
    kicker: { ...type.overline, color: palette.blue, letterSpacing: 0.8 },
    metaRow: {
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      justifyContent: 'space-between' as const,
      gap: space.md,
    },
    headline: {
      ...(lead ? type.heroTitle : type.bodySemibold),
      color: palette.navy,
      lineHeight: lead ? 26 : 22,
    },
    savedHeadline: { ...type.bodySemibold, color: palette.navy, flex: 1, lineHeight: 20 },
    summary: { ...type.body, color: palette.slate, lineHeight: 22 },
    footer: {
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      justifyContent: 'space-between' as const,
      gap: space.md,
      marginTop: space.xxs,
    },
    byline: { ...type.captionMedium, color: palette.navy, flex: 1 },
    time: { ...type.caption, color: palette.slate },
    savedRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.md },
    savedCopy: { flex: 1, minWidth: 0, gap: space.xxs },
    leadRule: { height: size.hairline, backgroundColor: palette.blue, width: 36, marginTop: space.xs },
  }));

  const when = formatWhen(article.publishedAt);

  if (saved) {
    return (
      <PressableScale
        onPress={() => router.push(`/news/${article.id}`)}
        style={styles.savedCard}
        accessibilityRole="button"
        accessibilityLabel={article.headline}
      >
        <View style={styles.savedRow}>
          <View style={styles.savedCopy}>
            <Text style={styles.kicker}>{article.category.toUpperCase()}</Text>
            <Text style={styles.savedHeadline} numberOfLines={2}>
              {article.headline}
            </Text>
            <Text style={styles.time} numberOfLines={1}>
              {[article.byline, when].filter(Boolean).join(' · ')}
            </Text>
          </View>
          <FavoriteNewsButton articleId={article.id} variant="compact" />
        </View>
      </PressableScale>
    );
  }

  return (
    <PressableScale
      onPress={() => router.push(`/news/${article.id}`)}
      style={styles.card}
      accessibilityRole="button"
      accessibilityLabel={article.headline}
    >
      <View style={styles.metaRow}>
        <Text style={styles.kicker}>{article.category.toUpperCase()}</Text>
        <FavoriteNewsButton articleId={article.id} variant="compact" />
      </View>
      <Text style={styles.headline}>{article.headline}</Text>
      {lead ? <View style={styles.leadRule} /> : null}
      <Text style={styles.summary} numberOfLines={lead ? 4 : 2}>
        {article.summary}
      </Text>
      <View style={styles.footer}>
        <Text style={styles.byline} numberOfLines={1}>
          {article.byline ?? 'Organisers'}
        </Text>
        <Text style={styles.time} numberOfLines={1}>
          {when}
        </Text>
      </View>
    </PressableScale>
  );
}
