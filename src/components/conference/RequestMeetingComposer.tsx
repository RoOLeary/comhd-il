import { CalendarClock, Check } from 'lucide-react-native';
import { useState } from 'react';
import { AccessibilityInfo, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { AuthButton } from '@/components/auth/AuthButton';
import { FormTextArea } from '@/components/forms/FormTextArea';
import { Card, Pill, ToggleSwitch } from '@/components/ui';
import { meetingSlots } from '@/data/conference';
import type { Attendee } from '@/data/directory';
import { useStore } from '@/store';
import { icon, lightPalette, radius, size, space, type, useColors, useThemedStyles } from '@/theme';

type Props = {
  attendee: Attendee;
};

export function RequestMeetingComposer({ attendee }: Props) {
  const c = useColors();
  const user = useStore((s) => s.session);
  const requestMeeting = useStore((s) => s.requestMeeting);
  const [enabled, setEnabled] = useState(false);
  const [slotId, setSlotId] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [sent, setSent] = useState<{ slotLabel: string; note: string } | null>(null);

  const styles = useThemedStyles((palette) => ({
    card: { padding: space.lg, gap: space.md },
    headingRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.sm },
    heading: { ...type.bodySemibold, color: palette.navy, flex: 1 },
    copy: { ...type.caption, color: palette.slate },
    slots: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: space.sm },
    success: {
      flexDirection: 'row' as const,
      alignItems: 'flex-start' as const,
      gap: space.md,
      padding: space.md,
      borderRadius: radius.field,
      backgroundColor: palette.successBg,
      borderWidth: size.hairline,
      borderColor: palette.success,
    },
    successIcon: {
      width: size.checkDot + 12,
      height: size.checkDot + 12,
      borderRadius: radius.pill,
      backgroundColor: palette.success,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
    },
    successTitle: { ...type.bodySemibold, color: palette.successText },
    successCopy: { ...type.caption, color: palette.successText, marginTop: space.xxs },
  }));

  const slot = meetingSlots.find((s) => s.id === slotId);

  const submit = () => {
    if (!enabled) {
      setError('Turn on Request a meeting to send.');
      return;
    }
    const result = requestMeeting(attendee.id, slotId ?? '', slot?.label ?? '', note);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setSent({ slotLabel: slot?.label ?? '', note: note.trim() });
    setError(undefined);
    setNote('');
    setSlotId(null);
    setEnabled(false);
    AccessibilityInfo.announceForAccessibility(`Meeting request sent to ${attendee.name}`);
  };

  return (
    <Card style={styles.card}>
      <View style={{ gap: space.xs }}>
        <View style={styles.headingRow}>
          <CalendarClock size={icon.md} color={sent ? c.success : c.navy} strokeWidth={icon.strokeWidth} />
          <Text style={styles.heading}>{sent && !enabled ? 'Request sent' : 'Request a meeting'}</Text>
          {attendee.acceptsMeetings ? (
            <ToggleSwitch
              value={enabled}
              onValueChange={(next) => {
                setEnabled(next);
                setError(undefined);
                if (next) setSent(null);
              }}
              accessibilityLabel="Request a meeting"
            />
          ) : null}
        </View>
        <Text style={styles.copy}>
          {!attendee.acceptsMeetings
            ? `${attendee.name.split(' ')[0]} isn’t taking meeting requests this week.`
            : sent && !enabled
              ? `${attendee.name} will confirm if they can make that slot.`
              : `Toggle on to propose a time. ${attendee.name.split(' ')[0]} will see this in their inbox${user?.name ? ` — sending as ${user.name}.` : '.'}`}
        </Text>
      </View>
      {sent && !enabled ? (
        <Animated.View
          entering={FadeInDown.duration(240)}
          style={styles.success}
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
        >
          <View style={styles.successIcon}>
            <Check size={icon.md} color={lightPalette.white} strokeWidth={icon.strokeWidthInline} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.successTitle}>{sent.slotLabel}</Text>
            <Text style={styles.successCopy}>{sent.note}</Text>
          </View>
        </Animated.View>
      ) : null}
      {attendee.acceptsMeetings && enabled ? (
        <>
          <View style={styles.slots}>
            {meetingSlots.map((s) => (
              <Pill
                key={s.id}
                size="sm"
                label={s.label}
                variant={slotId === s.id ? 'primary' : 'outline'}
                onPress={() => setSlotId(s.id)}
              />
            ))}
          </View>
          <FormTextArea
            label="Why meet?"
            hint="A sentence on what you want to cover is enough."
            value={note}
            onChangeText={setNote}
            error={error}
            placeholder={`e.g. Would love 15 minutes on ${attendee.interests[0]?.toLowerCase() ?? 'your work'}.`}
          />
          <AuthButton label="Send request" onPress={submit} />
        </>
      ) : null}
    </Card>
  );
}
