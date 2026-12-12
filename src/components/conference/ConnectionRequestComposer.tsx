import { Check, UserPlus } from 'lucide-react-native';
import { useState } from 'react';
import { AccessibilityInfo, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { AuthButton } from '@/components/auth/AuthButton';
import { FormTextArea } from '@/components/forms/FormTextArea';
import { Card, ToggleSwitch } from '@/components/ui';
import { useStore } from '@/store';
import { icon, lightPalette, radius, size, space, type, useColors, useThemedStyles } from '@/theme';

type Props = {
  personKind: 'attendee' | 'speaker';
  personId: string;
  name: string;
  acceptsConnections?: boolean;
  hint?: string;
};

export function ConnectionRequestComposer({ personKind, personId, name, acceptsConnections, hint }: Props) {
  const c = useColors();
  const user = useStore((s) => s.session);
  const requestConnection = useStore((s) => s.requestConnection);
  const existing = useStore((s) =>
    s.connectionRequests.find((r) => r.personKind === personKind && r.personId === personId),
  );
  const mutual = existing?.status === 'mutual';
  const [enabled, setEnabled] = useState(false);
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [sent, setSent] = useState<string | null>(existing && !mutual ? existing.note : null);

  const styles = useThemedStyles((palette) => ({
    card: { padding: space.lg, gap: space.md },
    headingRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.sm },
    heading: { ...type.bodySemibold, color: palette.navy, flex: 1 },
    copy: { ...type.caption, color: palette.slate },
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

  const first = name.split(' ')[0];

  const submit = () => {
    if (!enabled) {
      setError('Turn on Connect to send a request.');
      return;
    }
    const result = requestConnection(personKind, personId, note);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setSent(note.trim() || existing?.note || 'Connection requested.');
    setError(undefined);
    setNote('');
    setEnabled(false);
    AccessibilityInfo.announceForAccessibility(`Connection request sent to ${name}`);
  };

  return (
    <Card style={styles.card}>
      <View style={{ gap: space.xs }}>
        <View style={styles.headingRow}>
          <UserPlus
            size={icon.md}
            color={mutual || (sent && !enabled) ? c.success : c.navy}
            strokeWidth={icon.strokeWidth}
          />
          <Text style={styles.heading}>
            {mutual ? 'Connected' : sent && !enabled ? 'Request sent' : 'Connect'}
          </Text>
          {acceptsConnections && !mutual ? (
            <ToggleSwitch
              value={enabled}
              onValueChange={(next) => {
                setEnabled(next);
                setError(undefined);
                if (next) setSent(null);
              }}
              accessibilityLabel="Connect"
            />
          ) : null}
        </View>
        <Text style={styles.copy}>
          {mutual
            ? `You and ${first} are connected.`
            : !acceptsConnections
              ? `${first} isn’t accepting connection requests.`
              : sent && !enabled
                ? `${name} will see this in My Network.`
                : `Toggle on to request a connection${user?.name ? ` as ${user.name}` : ''}.`}
        </Text>
      </View>
      {mutual ? (
        <Animated.View
          entering={FadeInDown.duration(240)}
          style={styles.success}
          accessibilityRole="text"
        >
          <View style={styles.successIcon}>
            <Check size={icon.md} color={lightPalette.white} strokeWidth={icon.strokeWidthInline} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.successTitle}>Mutual connection</Text>
            <Text style={styles.successCopy}>{existing?.note}</Text>
          </View>
        </Animated.View>
      ) : sent && !enabled ? (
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
            <Text style={styles.successTitle}>Connection requested</Text>
            <Text style={styles.successCopy}>{sent}</Text>
          </View>
        </Animated.View>
      ) : null}
      {acceptsConnections && enabled && !mutual ? (
        <>
          <FormTextArea
            label="Note"
            hint="Say why you’d like to connect."
            value={note}
            onChangeText={setNote}
            error={error}
            placeholder={hint ?? `Hi ${first}, would love to stay in touch after the summit.`}
          />
          <AuthButton label="Send request" onPress={submit} />
        </>
      ) : null}
    </Card>
  );
}
