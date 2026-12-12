import { ChevronRight, type LucideIcon } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { Avatar, PressableScale } from '@/components/ui';
import { avatarSize, icon, space, type, useColors, useThemedStyles } from '@/theme';

type Props = {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  avatarName?: string;
  onPress: () => void;
  divider?: boolean;
};

export function DirectoryRow({ title, subtitle, icon: Icon, avatarName, onPress, divider }: Props) {
  const c = useColors();
  const styles = useThemedStyles((palette) => ({
    divider: {
      height: 1,
      backgroundColor: palette.line,
      marginLeft: space.lg + (avatarName ? avatarSize.sm + space.md : 0),
    },
    row: {
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      gap: space.md,
      paddingHorizontal: space.lg,
      paddingVertical: space.md,
    },
    labels: { flex: 1, minWidth: 0 },
    title: { ...type.bodyMedium, color: palette.navy },
    subtitle: { ...type.caption, color: palette.slate, marginTop: space.xxs },
  }));

  return (
    <>
      {divider ? <View style={styles.divider} /> : null}
      <PressableScale accessibilityRole="button" onPress={onPress} style={styles.row}>
        {avatarName ? <Avatar size="sm" name={avatarName} accessibilityLabel={avatarName} /> : null}
        {Icon ? <Icon size={icon.md} color={c.blue} strokeWidth={icon.strokeWidth} /> : null}
        <View style={styles.labels}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          {subtitle ? (
            <Text style={styles.subtitle} numberOfLines={2}>
              {subtitle}
            </Text>
          ) : null}
        </View>
        <ChevronRight size={icon.sm} color={c.slate} strokeWidth={icon.strokeWidth} />
      </PressableScale>
    </>
  );
}