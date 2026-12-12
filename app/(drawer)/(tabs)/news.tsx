import { Bookmark } from 'lucide-react-native';
import { ScrollView, View } from 'react-native';

import { BadgeHeaderActions } from '@/components/conference/BadgeHeaderActions';
import { NewsCard } from '@/components/conference/NewsCard';
import { SocialTicker } from '@/components/conference/SocialTicker';
import { EmptyState, ScreenHeader, SectionLabel, ThemedScreen } from '@/components/ui';
import { newsArticles, newsById, socialTicks } from '@/data/conference';
import { useStore } from '@/store';
import { space } from '@/theme';

export default function NewsScreen() {
  const favoriteNewsIds = useStore((s) => s.favoriteNewsIds);
  const sorted = [...newsArticles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const [lead, ...rest] = sorted;
  const saved = favoriteNewsIds
    .map((id) => newsById(id))
    .filter((a): a is NonNullable<typeof a> => Boolean(a))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  return (
    <ThemedScreen>
      <ScreenHeader
        eyebrow="Updates"
        title="News"
        onBack={false}
        drawerMenu
        right={<BadgeHeaderActions />}
      />
      <SocialTicker ticks={socialTicks} />
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: space.lg,
          paddingBottom: space.xxl,
          gap: space.md,
          paddingTop: space.md,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ gap: space.sm }}>
          <SectionLabel>Saved</SectionLabel>
          {saved.length === 0 ? (
            <EmptyState
              icon={Bookmark}
              title="No saved stories"
              subtitle="Bookmark a briefing to keep it on this panel."
            />
          ) : (
            <View style={{ gap: space.sm }}>
              {saved.map((article) => (
                <NewsCard key={article.id} article={article} variant="saved" />
              ))}
            </View>
          )}
        </View>
        <SectionLabel>Latest</SectionLabel>
        {lead ? <NewsCard article={lead} variant="lead" /> : null}
        {rest.map((article) => (
          <NewsCard key={article.id} article={article} />
        ))}
      </ScrollView>
    </ThemedScreen>
  );
}
