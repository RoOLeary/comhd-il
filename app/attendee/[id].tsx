import { useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';

import { ConnectionRequestComposer } from '@/components/conference/ConnectionRequestComposer';
import { ProfileHero } from '@/components/conference/ProfileHero';
import { RequestMeetingComposer } from '@/components/conference/RequestMeetingComposer';
import { Badge, Card, ScreenHeader, ThemedScreen } from '@/components/ui';
import { attendeeById, companyById } from '@/data/directory';
import { space, type, useThemedStyles } from '@/theme';

export default function AttendeeProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const person = attendeeById(id ?? '');
  const styles = useThemedStyles((palette) => ({
    content: { padding: space.lg, gap: space.lg, paddingBottom: space.xxl },
    body: { ...type.body, color: palette.navy, lineHeight: 22 },
    tags: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: space.sm },
    meta: { ...type.caption, color: palette.slate },
    companyName: { ...type.bodySemibold, color: palette.navy },
  }));

  if (!person) {
    return (
      <ThemedScreen>
        <ScreenHeader title="Attendee" />
        <View style={{ padding: space.lg }}>
          <Text style={styles.meta}>Profile not found.</Text>
        </View>
      </ThemedScreen>
    );
  }

  const company = companyById(person.companyId);

  return (
    <ThemedScreen>
      <ScreenHeader eyebrow="Attendee" title={person.name} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ProfileHero
          name={person.name}
          title={person.title}
          companyId={person.companyId}
          badgeLabel="Delegate"
          personKind="attendee"
          personId={person.id}
        />
        <Text style={styles.body}>{person.bio}</Text>
        <View style={styles.tags}>
          {person.interests.map((t) => (
            <Badge key={t} label={t} tone="neutral" />
          ))}
        </View>
        <ConnectionRequestComposer
          personKind="attendee"
          personId={person.id}
          name={person.name}
          acceptsConnections={person.acceptsConnections}
        />
        <RequestMeetingComposer attendee={person} />
        {company ? (
          <Card style={{ padding: space.lg, gap: space.sm }}>
            <Text style={styles.meta}>Works at</Text>
            <Text style={styles.companyName}>{company.name}</Text>
            <Text style={styles.body}>{company.tagline}</Text>
          </Card>
        ) : null}
      </ScrollView>
    </ThemedScreen>
  );
}