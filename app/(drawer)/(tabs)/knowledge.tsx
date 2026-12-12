import { router } from 'expo-router';
import { BookOpen, RotateCcw, X } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { ChatView } from '@/components/chat/ChatView';
import { Card, IconButton, ScreenHeader, SectionLabel, SuggestionCard, ThemedScreen } from '@/components/ui';
import { knowledgeSuggestions } from '@/data/mock';
import { useStore } from '@/store';
import { icon, radius, size, space, type, useColors, useThemedStyles } from '@/theme';

function useHelpStyles() {
  return useThemedStyles((c) => ({
    flex: { flex: 1 },
    intro: { gap: space.lg },
    introCard: { flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.lg },
    introIcon: {
      width: size.iconButton,
      height: size.iconButton,
      borderRadius: radius.pill,
      backgroundColor: c.blueLight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    introTitle: { ...type.bodySemibold, color: c.navy },
    introText: { ...type.caption, color: c.slate, marginTop: space.xxs },
    stack: { gap: space.sm },
    headerActions: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  }));
}

function Intro() {
  const c = useColors();
  const styles = useHelpStyles();
  const send = useStore((s) => s.send);
  return (
    <View style={styles.intro}>
      <Card style={styles.introCard}>
        <View style={styles.introIcon}>
          <BookOpen size={icon.md} color={c.blue} strokeWidth={icon.strokeWidth} />
        </View>
        <View style={styles.flex}>
          <Text style={styles.introTitle}>Knowledge base</Text>
          <Text style={styles.introText}>
            Ask policies, shipping, and product questions. Responses are canned for the demo — plug in your RAG or help
            centre API.
          </Text>
        </View>
      </Card>
      <View>
        <SectionLabel>Popular questions</SectionLabel>
        <View style={styles.stack}>
          {knowledgeSuggestions.map((q) => (
            <SuggestionCard key={q.text} text={q.text} votes={q.votes} onPress={() => void send('knowledge', q.text)} />
          ))}
        </View>
      </View>
    </View>
  );
}

const leaveHelp = () => (router.canGoBack() ? router.back() : router.push('/(drawer)/(tabs)'));

export default function KnowledgeScreen() {
  const styles = useHelpStyles();
  const reset = useStore((s) => s.reset);

  return (
    <ThemedScreen>
      <ScreenHeader
        eyebrow="Self-serve"
        title="Help library"
        onBack={leaveHelp}
        right={
          <View style={styles.headerActions}>
            <IconButton icon={RotateCcw} accessibilityLabel="Start over" onPress={() => reset('knowledge')} />
            <IconButton icon={X} accessibilityLabel="Close help" onPress={leaveHelp} strokeWidth={icon.strokeWidthInline} />
          </View>
        }
      />
      <ChatView thread="knowledge" intro={<Intro />} placeholder="Search help articles" bottomInset={false} />
    </ThemedScreen>
  );
}