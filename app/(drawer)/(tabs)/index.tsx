import { router } from 'expo-router';
import { Text, View } from 'react-native';
import Animated, { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';

import { BadgeHeaderActions } from '@/components/conference/BadgeHeaderActions';
import { FeatureTiles } from '@/components/conference/FeatureTiles';
import { NewsCard } from '@/components/conference/NewsCard';
import { SessionCarousel } from '@/components/conference/SessionCarousel';
import { SocialTicker } from '@/components/conference/SocialTicker';
import { SpeakerCarousel } from '@/components/conference/SpeakerCarousel';
import { PromoCarousel } from '@/components/store/PromoCarousel';
import { Avatar, PressableScale, ScreenHeader, SectionLabel, Stagger, ThemedScreen } from '@/components/ui';
import { conference, featuredHomeSessions, featureTiles, homePromos, newsArticles, socialTicks } from '@/data/conference';
import { speakers } from '@/data/directory';
import { useStore } from '@/store';
import { space, type, useThemedStyles } from '@/theme';

export default function HomeScreen() {
  const user = useStore((s) => s.session);
  const scrollY = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollY.value = e.contentOffset.y;
    },
  });
  const styles = useThemedStyles((c) => ({
    content: { paddingBottom: space.xxl, gap: space.lg },
    hero: { paddingHorizontal: space.lg, paddingTop: space.md, gap: space.xs },
    title: { ...type.greeting, color: c.navy },
    meta: { ...type.body, color: c.slate },
    section: { gap: space.md },
    newsList: { paddingHorizontal: space.lg, gap: space.md },
  }));

  const onPromoCta = (slide: (typeof homePromos)[number]) => {
    if (slide.id === 'hp1') router.push('/pass');
    else if (slide.id === 'hp2') router.push('/lounge');
    else router.push('/(tabs)/schedule');
  };

  const latestNews = [...newsArticles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 2);
  const displayName = user?.name ?? 'Guest';
  const featuredSessions = featuredHomeSessions();
  const featuredSpeakers = speakers.slice(0, 8);

  return (
    <ThemedScreen>
      <ScreenHeader
        eyebrow={conference.dates}
        title="Comhdáil"
        scrolledTitle="Discover"
        onBack={false}
        drawerMenu
        sticky
        scrollY={scrollY}
        scrollShiftTitle
        scrollLeading={
          <PressableScale
            accessibilityRole="button"
            accessibilityLabel="Open profile"
            onPress={() => router.push('/(drawer)/(tabs)/profile')}
            style={{ alignItems: 'center', justifyContent: 'center' }}
          >
            <Avatar size="sm" name={displayName} imageUri={user?.photoUrl} />
          </PressableScale>
        }
        right={<BadgeHeaderActions />}
      />
      <SocialTicker ticks={socialTicks} />
      <Animated.ScrollView
        onScroll={onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Stagger index={0}>
          <View style={styles.hero}>
            <Text style={styles.title}>
              {user?.name?.trim() ? `Hello ${user.name.trim().split(/\s+/)[0]}` : 'Hello'}
            </Text>
            <Text style={styles.meta}>
              {conference.name} · {conference.tagline} · {conference.venue}
            </Text>
          </View>
        </Stagger>
        <Stagger index={1}>
          <PromoCarousel slides={homePromos} onCta={onPromoCta} />
        </Stagger>
        <Stagger index={2}>
          <SessionCarousel title="Featured sessions" sessions={featuredSessions} />
        </Stagger>
        <Stagger index={3}>
          <FeatureTiles title="Explore" tiles={featureTiles} />
        </Stagger>
        <Stagger index={4}>
          <SpeakerCarousel title="Speakers" speakers={featuredSpeakers} />
        </Stagger>
        <Stagger index={5}>
          <View style={styles.section}>
            <View style={{ paddingHorizontal: space.lg }}>
              <SectionLabel>Latest news</SectionLabel>
            </View>
            <View style={styles.newsList}>
              {latestNews.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </View>
          </View>
        </Stagger>
      </Animated.ScrollView>
    </ThemedScreen>
  );
}