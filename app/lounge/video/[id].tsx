import { useLocalSearchParams } from 'expo-router';
import { Play } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { Card, ScreenHeader, ThemedScreen } from '@/components/ui';
import { sessionById, videoById } from '@/data/conference';
import { icon, space, type, useColors, useThemedStyles } from '@/theme';

export default function LoungeVideoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const video = videoById(id ?? '');
  const linked = video?.sessionId ? sessionById(video.sessionId) : undefined;
  const c = useColors();
  const styles = useThemedStyles((palette) => ({
    content: { padding: space.lg, gap: space.lg },
    stage: {
      height: 200,
      borderRadius: 16,
      backgroundColor: palette.navy,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
    },
    title: { ...type.heroTitle, color: palette.navy },
    body: { ...type.body, color: palette.slate },
  }));

  if (!video) {
    return (
      <ThemedScreen>
        <ScreenHeader title="Video" />
        <View style={styles.content}>
          <Text style={styles.body}>Recording not available.</Text>
        </View>
      </ThemedScreen>
    );
  }

  return (
    <ThemedScreen>
      <ScreenHeader eyebrow={video.duration} title="Replay" />
      <View style={styles.content}>
        <Card style={styles.stage}>
          <Play size={icon.lg * 2} color={c.inverse} strokeWidth={icon.strokeWidth} />
        </Card>
        <Text style={styles.title}>{video.title}</Text>
        <Text style={styles.body}>{video.description}</Text>
        {linked ? <Text style={styles.body}>From session: {linked.title}</Text> : null}
        <Text style={styles.body}>Demo player — wire `expo-av` or your CDN URL in production.</Text>
      </View>
    </ThemedScreen>
  );
}