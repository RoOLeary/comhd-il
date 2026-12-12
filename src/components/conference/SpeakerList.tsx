import { Text, View } from 'react-native';

import { Avatar } from '@/components/ui';
import { space, type, useThemedStyles } from '@/theme';

type Props = {
  speakers: string[];
};

export function SpeakerList({ speakers }: Props) {
  const styles = useThemedStyles((palette) => ({
    list: { gap: space.md },
    row: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.md },
    copy: { flex: 1, minWidth: 0 },
    name: { ...type.bodyMedium, color: palette.navy },
    hint: { ...type.microRegular, color: palette.slate },
  }));

  return (
    <View style={styles.list}>
      {speakers.map((name) => (
        <View key={name} style={styles.row}>
          <Avatar size="sm" name={name} accessibilityLabel={name} />
          <View style={styles.copy}>
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.hint}>Speaker photo placeholder</Text>
          </View>
        </View>
      ))}
    </View>
  );
}