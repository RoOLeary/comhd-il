import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';

import { DirectoryRow } from '@/components/conference/DirectoryRow';
import { FavoriteCompanyButton } from '@/components/conference/FavoriteCompanyButton';
import { Card, ScreenHeader, SectionLabel, ThemedScreen } from '@/components/ui';
import {
  attendees,
  companyById,
  speakers,
  type Attendee,
  type Speaker,
} from '@/data/directory';
import { space, type, useThemedStyles } from '@/theme';

export default function CompanyProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const company = companyById(id ?? '');
  const styles = useThemedStyles((palette) => ({
    content: { padding: space.lg, gap: space.lg, paddingBottom: space.xxl },
    name: { ...type.heroTitle, color: palette.navy },
    tagline: { ...type.body, color: palette.slate },
    booth: { ...type.captionMedium, color: palette.blue },
    body: { ...type.body, color: palette.navy, lineHeight: 22 },
    meta: { ...type.caption, color: palette.slate },
    listCard: { overflow: 'hidden' as const },
  }));

  if (!company) {
    return (
      <ThemedScreen>
        <ScreenHeader title="Company" />
        <View style={{ padding: space.lg }}>
          <Text style={styles.meta}>Company not found.</Text>
        </View>
      </ThemedScreen>
    );
  }

  const teamSpeakers = speakers.filter((s) => s.companyId === company.id);
  const teamAttendees = attendees.filter((a) => a.companyId === company.id);

  const renderPeople = (label: string, people: (Speaker | Attendee)[], kind: 'speaker' | 'attendee') => {
    if (people.length === 0) return null;
    return (
      <View>
        <SectionLabel>{label}</SectionLabel>
        <Card style={styles.listCard}>
          {people.map((p, i) => (
            <DirectoryRow
              key={p.id}
              title={p.name}
              subtitle={p.title}
              divider={i > 0}
              onPress={() => router.push(`/${kind}/${p.id}`)}
            />
          ))}
        </Card>
      </View>
    );
  };

  return (
    <ThemedScreen>
      <ScreenHeader
        eyebrow="Exhibitor"
        title={company.name}
        right={<FavoriteCompanyButton companyId={company.id} variant="header" />}
      />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={{ gap: space.xs }}>
          <Text style={styles.name}>{company.name}</Text>
          <Text style={styles.tagline}>{company.tagline}</Text>
          {company.booth ? <Text style={styles.booth}>{company.booth}</Text> : null}
          <Text style={styles.meta}>{company.website}</Text>
        </View>
        <FavoriteCompanyButton companyId={company.id} variant="inline" />
        <Text style={styles.body}>{company.about}</Text>
        {renderPeople('Speakers', teamSpeakers, 'speaker')}
        {renderPeople('People here', teamAttendees, 'attendee')}
      </ScrollView>
    </ThemedScreen>
  );
}