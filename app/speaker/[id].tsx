import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';

import { ConnectionRequestComposer } from '@/components/conference/ConnectionRequestComposer';
import { ProfileHero } from '@/components/conference/ProfileHero';
import { SessionCard } from '@/components/conference/SessionCard';
import { Badge, Card, PressableScale, ScreenHeader, SectionLabel, ThemedScreen } from '@/components/ui';
import { companyById, speakerById, sessionsForSpeaker } from '@/data/directory';
import { overlappingSessionIdsForDay } from '@/data/conference';
import { space, type, useThemedStyles } from '@/theme';

export default function SpeakerProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const speaker = speakerById(id ?? '');
  const styles = useThemedStyles((palette) => ({
    content: { padding: space.lg, gap: space.lg, paddingBottom: space.xxl },
    body: { ...type.body, color: palette.navy, lineHeight: 22 },
    tags: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: space.sm },
    meta: { ...type.caption, color: palette.slate },
    companyName: { ...type.bodySemibold, color: palette.navy },
  }));

  if (!speaker) {
    return (
      <ThemedScreen>
        <ScreenHeader title="Speaker" />
        <View style={{ padding: space.lg }}>
          <Text style={styles.meta}>Speaker not found.</Text>
        </View>
      </ThemedScreen>
    );
  }

  const company = companyById(speaker.companyId);
  const programme = sessionsForSpeaker(speaker.id);

  return (
    <ThemedScreen>
      <ScreenHeader eyebrow="Speaker" title={speaker.name} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ProfileHero
          name={speaker.name}
          title={speaker.title}
          companyId={speaker.companyId}
          badgeLabel="Speaker"
          personKind="speaker"
          personId={speaker.id}
        />
        {company?.booth ? <Text style={styles.meta}>Meet {company.name} at {company.booth}</Text> : null}
        <Text style={styles.body}>{speaker.bio}</Text>
        <View style={styles.tags}>
          {speaker.topics.map((t) => (
            <Badge key={t} label={t} tone="neutral" />
          ))}
        </View>
        <ConnectionRequestComposer
          personKind="speaker"
          personId={speaker.id}
          name={speaker.name}
          acceptsConnections={speaker.acceptsConnections}
        />
        <View>
          <SectionLabel>Sessions</SectionLabel>
          {programme.length === 0 ? (
            <Card style={{ padding: space.lg }}>
              <Text style={styles.meta}>No listed sessions for this speaker in the demo data.</Text>
            </Card>
          ) : (
            <View style={{ gap: space.md }}>
              {programme.map((session) => (
                <SessionCard
                  key={session.id}
                  session={session}
                  compact
                  hasOverlap={overlappingSessionIdsForDay(session.dayId).has(session.id)}
                />
              ))}
            </View>
          )}
        </View>
        {company ? (
          <PressableScale
            accessibilityRole="button"
            accessibilityLabel={`Open ${company.name}`}
            onPress={() => router.push(`/company/${company.id}`)}
          >
            <Card style={{ padding: space.lg, gap: space.sm }}>
              <Text style={styles.meta}>Company</Text>
              <Text style={styles.companyName}>{company.name}</Text>
              <Text style={styles.body}>{company.tagline}</Text>
            </Card>
          </PressableScale>
        ) : null}
      </ScrollView>
    </ThemedScreen>
  );
}