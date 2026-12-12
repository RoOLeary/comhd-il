import { router } from 'expo-router';
import { Lock, Play } from 'lucide-react-native';
import { ScrollView, Text, View } from 'react-native';

import { LoungeStoryCarousel } from '@/components/conference/LoungeStoryCarousel';
import { SocialTicker } from '@/components/conference/SocialTicker';
import { Badge, Card, PressableScale, ScreenHeader, SectionLabel, ThemedScreen } from '@/components/ui';
import { embargoedStories, isEmbargoActive, loungeStories, mediaVideos, socialTicks } from '@/data/conference';
import { useStore } from '@/store';
import { icon, space, type, useColors, useThemedStyles } from '@/theme';

export default function MediaLoungeScreen() {
  const c = useColors();
  const press = useStore((s) => s.pressCredentials);
  const styles = useThemedStyles((palette) => ({
    content: { paddingBottom: space.xxl, gap: space.xl },
    section: { paddingHorizontal: space.lg },
    videoRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.md, padding: space.lg },
    storyRow: { padding: space.lg, gap: space.sm },
    title: { ...type.bodySemibold, color: palette.navy },
    body: { ...type.caption, color: palette.slate },
    locked: { opacity: 0.55 },
  }));

  return (
    <ThemedScreen>
      <ScreenHeader eyebrow="Press & replays" title="Media lounge" />
      <SocialTicker ticks={socialTicks} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <LoungeStoryCarousel stories={loungeStories} />
        <View style={styles.section}>
          <SectionLabel>Videos</SectionLabel>
          {mediaVideos.map((video) => (
            <Card key={video.id} style={{ marginTop: space.md }}>
              <PressableScale
                onPress={() => router.push(`/lounge/video/${video.id}`)}
                style={styles.videoRow}
                accessibilityRole="button"
                accessibilityLabel={video.title}
              >
                <Play size={icon.lg} color={c.blue} strokeWidth={icon.strokeWidth} />
                <View style={{ flex: 1, gap: space.xs }}>
                  <Text style={styles.title}>{video.title}</Text>
                  <Text style={styles.body}>
                    {video.duration} · {video.description}
                  </Text>
                </View>
              </PressableScale>
            </Card>
          ))}
        </View>
        <View style={styles.section}>
          <SectionLabel>Embargoed stories</SectionLabel>
          {!press ? (
            <Text style={[styles.body, { paddingTop: space.sm }]}>
              Press credentials required. Sign in with a press email or enable credentials in Settings.
            </Text>
          ) : null}
          {embargoedStories.map((story) => {
            const locked = !press || isEmbargoActive(story.embargoUntil);
            return (
              <Card key={story.id} style={{ marginTop: space.md }}>
                <PressableScale
                  onPress={() => {
                    if (!press) return;
                    router.push(`/lounge/story/${story.id}`);
                  }}
                  style={[styles.storyRow, !press && styles.locked]}
                  accessibilityRole="button"
                  accessibilityLabel={story.headline}
                  disabled={!press}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
                    {locked ? <Lock size={icon.sm} color={c.slate} strokeWidth={icon.strokeWidth} /> : null}
                    <Text style={styles.title}>{story.headline}</Text>
                  </View>
                  <Text style={styles.body} numberOfLines={2}>
                    {story.lede}
                  </Text>
                  <Badge
                    tone={locked ? 'warn' : 'success'}
                    label={
                      !press
                        ? 'Press only'
                        : locked
                          ? `Embargo until ${new Date(story.embargoUntil).toLocaleString()}`
                          : 'Embargo lifted — OK to publish'
                    }
                  />
                </PressableScale>
              </Card>
            );
          })}
        </View>
      </ScrollView>
    </ThemedScreen>
  );
}