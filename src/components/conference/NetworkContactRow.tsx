import { router } from 'expo-router';
import { Star, Trash2 } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import Swipeable, { type SwipeableMethods } from 'react-native-gesture-handler/ReanimatedSwipeable';
import type { SharedValue } from 'react-native-reanimated';

import { Avatar } from '@/components/ui';
import type { NetworkContact } from '@/store/types';
import { icon, lightPalette, space, type, useThemedStyles } from '@/theme';

type Props = {
  contact: NetworkContact;
  divider?: boolean;
  onStar: () => void;
  onRemove: () => void;
};

function Action({
  label,
  color,
  icon: Icon,
  onPress,
}: {
  label: string;
  color: string;
  icon: typeof Star;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={{
        width: 84,
        alignItems: 'center',
        justifyContent: 'center',
        gap: space.xs,
        backgroundColor: color,
      }}
    >
      <Icon size={icon.md} color={lightPalette.white} strokeWidth={icon.strokeWidthInline} />
      <Text style={{ ...type.micro, color: lightPalette.white }}>{label}</Text>
    </Pressable>
  );
}

export function NetworkContactRow({ contact, divider, onStar, onRemove }: Props) {
  const styles = useThemedStyles((palette) => ({
    wrap: { backgroundColor: palette.white },
    divider: { height: 1, backgroundColor: palette.line, marginLeft: space.lg },
    row: {
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      gap: space.md,
      paddingHorizontal: space.lg,
      paddingVertical: space.md,
      backgroundColor: palette.white,
    },
    labels: { flex: 1, minWidth: 0 },
    titleRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.xs },
    title: { ...type.bodyMedium, color: palette.navy, flex: 1 },
    subtitle: { ...type.caption, color: palette.slate, marginTop: space.xxs },
  }));

  const subtitle = [contact.title, contact.company].filter(Boolean).join(' · ') || contact.payload;

  const openProfile = () => {
    if (contact.personKind === 'attendee' && contact.personId) {
      router.push(`/attendee/${contact.personId}`);
      return;
    }
    if (contact.personKind === 'speaker' && contact.personId) {
      router.push(`/speaker/${contact.personId}`);
    }
  };

  const left = (_p: SharedValue<number>, _t: SharedValue<number>, methods: SwipeableMethods) => (
    <Action
      label={contact.starred ? 'Unstar' : 'Star'}
      color="#d97706"
      icon={Star}
      onPress={() => {
        onStar();
        methods.close();
      }}
    />
  );

  const right = (_p: SharedValue<number>, _t: SharedValue<number>, methods: SwipeableMethods) => (
    <Action
      label="Remove"
      color="#dc2626"
      icon={Trash2}
      onPress={() => {
        methods.close();
        onRemove();
      }}
    />
  );

  return (
    <Swipeable
      friction={2}
      overshootLeft={false}
      overshootRight={false}
      renderLeftActions={left}
      renderRightActions={right}
    >
      <View style={styles.wrap}>
        {divider ? <View style={styles.divider} /> : null}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={contact.name}
          onPress={openProfile}
          style={styles.row}
        >
          <Avatar size="sm" name={contact.name} accessibilityLabel={contact.name} />
          <View style={styles.labels}>
            <View style={styles.titleRow}>
              <Text style={styles.title} numberOfLines={1}>
                {contact.name}
              </Text>
              {contact.starred ? <Star size={icon.xs} color="#d97706" fill="#d97706" strokeWidth={icon.strokeWidth} /> : null}
            </View>
            <Text style={styles.subtitle} numberOfLines={1}>
              {subtitle}
            </Text>
          </View>
        </Pressable>
      </View>
    </Swipeable>
  );
}
