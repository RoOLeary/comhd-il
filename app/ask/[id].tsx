import { useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { KeyboardAvoidingView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AskQuestionComposer } from '@/components/conference/AskQuestionComposer';
import { ScreenHeader, ThemedScreen } from '@/components/ui';
import { formatSessionTime, sessionById } from '@/data/conference';
import { space, type, useThemedStyles } from '@/theme';

export default function AskSpeakerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const session = sessionById(id ?? '');
  const insets = useSafeAreaInsets();

  const styles = useThemedStyles((palette) => ({
    content: { padding: space.lg, gap: space.lg, paddingBottom: insets.bottom + space.xl },
    title: { ...type.heroTitle, color: palette.navy },
    meta: { ...type.caption, color: palette.slate },
  }));

  if (!session || !session.acceptsQuestions) {
    return (
      <ThemedScreen>
        <ScreenHeader title="Ask a question" />
        <View style={{ padding: space.lg }}>
          <Text style={styles.meta}>This session is not taking pre-submitted questions.</Text>
        </View>
      </ThemedScreen>
    );
  }

  const time = `${formatSessionTime(session.startAt)} – ${formatSessionTime(session.endAt)} · ${session.room}`;

  return (
    <ThemedScreen>
      <ScreenHeader eyebrow={session.track} title="Ask a question" />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={{ gap: space.xs }}>
            <Text style={styles.title}>{session.title}</Text>
            <Text style={styles.meta}>{time}</Text>
          </View>
          <AskQuestionComposer session={session} />
        </ScrollView>
      </KeyboardAvoidingView>
    </ThemedScreen>
  );
}
