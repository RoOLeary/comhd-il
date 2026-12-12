import { Trash2 } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import Swipeable, { type SwipeableMethods } from 'react-native-gesture-handler/ReanimatedSwipeable';
import type { SharedValue } from 'react-native-reanimated';

import { ConnectionStatusBadge } from '@/components/conference/ConnectionStatusBadge';
import { Avatar } from '@/components/ui';
import type { ConnectionStatus } from '@/store/types';
import { icon, lightPalette, space, type, useThemedStyles } from '@/theme';

type Props = {
  title: string;
  subtitle?: string;
  note?: string;
  avatarName?: string;
  avatarShape?: 'circle' | 'tile';
  connectionStatus?: ConnectionStatus;
  divider?: boolean;
  onPress?: () => void;
  onRemove: () => void;
};

export function NetworkSavedRow({
  title,
  subtitle,
  note,
  avatarName,
  avatarShape = 'circle',
  connectionStatus,
  divider,
  onPress,
  onRemove,
}: Props) {
  const styles = useThemedStyles((palette) => ({
    wrap: { backgroundColor: palette.white },
    divider: { height: 1, backgroundColor: palette.line, marginLeft: space.lg },
    row: {
      flexDirection: 'row' as const,
      alignItems: 'flex-start' as const,
      gap: space.md,
      paddingHorizontal: space.lg,
      paddingVertical: space.md,
      backgroundColor: palette.white,
    },
    labels: { flex: 1, minWidth: 0 },
    titleRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.sm },
    title: { ...type.bodyMedium, color: palette.navy, flex: 1 },
    subtitle: { ...type.caption, color: palette.slate, marginTop: space.xxs },
    note: { ...type.caption, color: palette.navy, marginTop: space.sm },
    remove: {
      width: 84,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      gap: space.xs,
      backgroundColor: '#dc2626',
    },
    removeLabel: { ...type.micro, color: lightPalette.white },
  }));

  const right = (_p: SharedValue<number>, _t: SharedValue<number>, methods: SwipeableMethods) => (
    <Pressable
      onPress={() => {
        methods.close();
        onRemove();
      }}
      accessibilityRole="button"
      accessibilityLabel="Remove"
      style={styles.remove}
    >
      <Trash2 size={icon.md} color={lightPalette.white} strokeWidth={icon.strokeWidthInline} />
      <Text style={styles.removeLabel}>Remove</Text>
    </Pressable>
  );

  return (
    <Swipeable friction={2} overshootLeft={false} overshootRight={false} renderRightActions={right}>
      <View style={styles.wrap}>
        {divider ? <View style={styles.divider} /> : null}
        <Pressable
          accessibilityRole={onPress ? 'button' : 'text'}
          accessibilityLabel={title}
          onPress={onPress}
          disabled={!onPress}
          style={styles.row}
        >
          {avatarName ? (
            <Avatar size="sm" name={avatarName} shape={avatarShape} accessibilityLabel={avatarName} />
          ) : null}
          <View style={styles.labels}>
            <View style={styles.titleRow}>
              <Text style={styles.title} numberOfLines={1}>
                {title}
              </Text>
              {connectionStatus ? <ConnectionStatusBadge status={connectionStatus} /> : null}
            </View>
            {subtitle ? (
              <Text style={styles.subtitle} numberOfLines={2}>
                {subtitle}
              </Text>
            ) : null}
            {note ? <Text style={styles.note}>{note}</Text> : null}
          </View>
        </Pressable>
      </View>
    </Swipeable>
  );
}
