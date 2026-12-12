import { useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';

import { FavoriteNewsButton } from '@/components/conference/FavoriteNewsButton';
import { ScreenHeader, ThemedScreen } from '@/components/ui';
import { newsById } from '@/data/conference';
import { size, space, type, useThemedStyles } from '@/theme';

export default function NewsDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const article = newsById(id ?? '');
  const styles = useThemedStyles((palette) => ({
    content: { padding: space.lg, gap: space.md, paddingBottom: space.xxl },
    kicker: { ...type.overline, color: palette.blue, letterSpacing: 0.8 },
    headline: { ...type.heroTitle, color: palette.navy, lineHeight: 28 },
    rule: { height: size.hairline, backgroundColor: palette.blue, width: 40 },
    summary: { ...type.body, color: palette.slate, lineHeight: 23 },
    meta: { ...type.caption, color: palette.slate },
    body: { ...type.body, color: palette.navy, lineHeight: 24 },
  }));

  if (!article) {
    return (
      <ThemedScreen>
        <ScreenHeader title="News" />
        <View style={styles.content}>
          <Text style={styles.body}>Article not found.</Text>
        </View>
      </ThemedScreen>
    );
  }

  const when = new Date(article.publishedAt).toLocaleString(undefined, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <ThemedScreen>
      <ScreenHeader
        eyebrow="News"
        title={article.category}
        right={<FavoriteNewsButton articleId={article.id} />}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.kicker}>{article.category.toUpperCase()}</Text>
        <Text style={styles.headline}>{article.headline}</Text>
        <View style={styles.rule} />
        <Text style={styles.meta}>{[article.byline ?? 'Organisers', when].join(' · ')}</Text>
        <Text style={styles.summary}>{article.summary}</Text>
        <Text style={styles.body}>{article.body}</Text>
      </ScrollView>
    </ThemedScreen>
  );
}
