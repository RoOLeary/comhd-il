import { router } from 'expo-router';
import { Text, View } from 'react-native';

import { ConnectionStatusBadge } from '@/components/conference/ConnectionStatusBadge';
import { Avatar, Badge, PressableScale } from '@/components/ui';
import { companyById } from '@/data/directory';
import { useConnectionStatus } from '@/store';
import { size, space, type, useColors, useThemedStyles } from '@/theme';

type Props = {
  name: string;
  title: string;
  companyId: string;
  badgeLabel?: string;
  personKind?: 'attendee' | 'speaker';
  personId?: string;
};

export function ProfileHero({ name, title, companyId, badgeLabel, personKind, personId }: Props) {
  const company = companyById(companyId);
  const connection = useConnectionStatus(personKind, personId);
  const c = useColors();
  const styles = useThemedStyles((palette) => ({
    row: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.lg },
    copy: { flex: 1, minWidth: 0, gap: space.xs },
    name: { ...type.heroTitle, color: palette.navy },
    title: { ...type.body, color: palette.slate },
    badges: {
      flexDirection: 'row' as const,
      flexWrap: 'wrap' as const,
      alignItems: 'center' as const,
      gap: space.sm,
      marginTop: space.xs,
    },
    avatarRing: {
      padding: size.hairline + 2,
      borderRadius: 999,
      borderWidth: 2,
    },
  }));

  return (
    <View style={styles.row}>
      <View
        style={
          connection
            ? [
                styles.avatarRing,
                { borderColor: connection === 'mutual' ? c.success : c.amber },
              ]
            : undefined
        }
      >
        <Avatar size="xl" name={name} accessibilityLabel={name} />
      </View>
      <View style={styles.copy}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.badges}>
          {badgeLabel ? <Badge label={badgeLabel} tone="accent" /> : null}
          {connection ? <ConnectionStatusBadge status={connection} /> : null}
          {company ? (
            <PressableScale
              accessibilityRole="button"
              accessibilityLabel={`Open ${company.name}`}
              onPress={() => router.push(`/company/${company.id}`)}
              scaleTo={0.98}
            >
              <Badge label={company.name} tone="neutral" />
            </PressableScale>
          ) : null}
        </View>
      </View>
    </View>
  );
}
