import { Bell, BellOff } from 'lucide-react-native';
import { useState } from 'react';
import { Alert, Text } from 'react-native';

import { PressableScale } from '@/components/ui/PressableScale';
import type { ConferenceSession } from '@/data/conference';
import { cancelSessionReminder, scheduleSessionReminder } from '@/lib/sessionReminders';
import { useStore } from '@/store';
import { icon, radius, size, space, type, useColors, useThemedStyles } from '@/theme';

type Props = {
  session: ConferenceSession;
  variant?: 'icon' | 'inline';
};

export function SessionReminderButton({ session, variant = 'icon' }: Props) {
  const c = useColors();
  const notificationId = useStore((s) => s.sessionReminders[session.id]);
  const setSessionReminder = useStore((s) => s.setSessionReminder);
  const [busy, setBusy] = useState(false);
  const on = Boolean(notificationId);

  const styles = useThemedStyles((palette) => ({
    iconBtn: { padding: space.xxs },
    inline: {
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      alignSelf: 'flex-start' as const,
      gap: space.sm,
      paddingHorizontal: space.md,
      paddingVertical: space.sm,
      borderRadius: radius.pill,
      borderWidth: size.hairline,
    },
    onLabel: { ...type.captionMedium, color: palette.blue },
    offLabel: { ...type.captionMedium, color: palette.slate },
  }));

  const toggle = async () => {
    if (busy) return;
    setBusy(true);
    try {
      if (on && notificationId) {
        await cancelSessionReminder(notificationId);
        setSessionReminder(session.id, null);
        return;
      }
      const id = await scheduleSessionReminder(session);
      if (!id) {
        Alert.alert('Notifications off', 'Allow notifications in Settings to get a reminder before this session.');
        return;
      }
      setSessionReminder(session.id, id);
    } catch {
      Alert.alert('Could not set reminder', 'Try again on a physical device with notification permission.');
    } finally {
      setBusy(false);
    }
  };

  const label = on ? 'Cancel session reminder' : 'Remind me before this session';

  if (variant === 'inline') {
    return (
      <PressableScale
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ selected: on }}
        onPress={() => void toggle()}
        pressedBg={c.blueLight}
        style={[
          styles.inline,
          {
            backgroundColor: on ? c.blueLight : c.tint,
            borderColor: on ? c.blue : c.line,
            opacity: busy ? 0.7 : 1,
          },
        ]}
      >
        {on ? (
          <Bell size={icon.sm} color={c.blue} fill={c.blue} strokeWidth={icon.strokeWidth} />
        ) : (
          <BellOff size={icon.sm} color={c.slate} strokeWidth={icon.strokeWidth} />
        )}
        <Text style={on ? styles.onLabel : styles.offLabel}>{on ? 'Reminder on' : 'Remind me'}</Text>
      </PressableScale>
    );
  }

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: on }}
      onPress={() => void toggle()}
      style={[styles.iconBtn, { opacity: busy ? 0.7 : 1 }]}
    >
      {on ? (
        <Bell size={icon.sm} color={c.blue} fill={c.blue} strokeWidth={icon.strokeWidth} />
      ) : (
        <Bell size={icon.sm} color={c.slate} strokeWidth={icon.strokeWidth} />
      )}
    </PressableScale>
  );
}
