import { Check, MessageSquareText } from 'lucide-react-native';
import { useState } from 'react';
import { AccessibilityInfo, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { AuthButton } from '@/components/auth/AuthButton';
import { FormTextArea } from '@/components/forms/FormTextArea';
import { Card, ToggleSwitch } from '@/components/ui';
import type { ConferenceSession } from '@/data/conference';
import { useStore } from '@/store';
import { icon, lightPalette, radius, size, space, type, useColors, useThemedStyles } from '@/theme';

type Props = {
  session: ConferenceSession;
  compact?: boolean;
};

export function AskQuestionComposer({ session, compact }: Props) {
  const c = useColors();
  const user = useStore((s) => s.session);
  const submitSpeakerQuestion = useStore((s) => s.submitSpeakerQuestion);
  const [enabled, setEnabled] = useState(false);
  const [text, setText] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [sent, setSent] = useState<string | null>(null);

  const styles = useThemedStyles((palette) => ({
    card: { padding: compact ? 0 : space.lg, gap: space.md },
    headingRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.sm },
    heading: { ...(compact ? type.captionMedium : type.bodySemibold), color: palette.navy, flex: 1 },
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

  if (!session.acceptsQuestions) return null;

  const submit = () => {
    if (!enabled) {
      setError('Turn on Ask a question to send.');
      return;
    }
    const result = submitSpeakerQuestion(session.id, text);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setSent(text.trim());
    setError(undefined);
    setText('');
    setEnabled(false);
    AccessibilityInfo.announceForAccessibility('Question sent to the speaker');
  };

  const body = (
    <>
      <View style={styles.headingRow}>
        <MessageSquareText size={compact ? icon.sm : icon.md} color={sent && !enabled ? c.success : c.navy} strokeWidth={icon.strokeWidth} />
        <Text style={styles.heading}>{sent && !enabled ? 'Question sent' : 'Ask a question'}</Text>
        <ToggleSwitch
          value={enabled}
          onValueChange={(next) => {
            setEnabled(next);
            setError(undefined);
            if (next) setSent(null);
          }}
          accessibilityLabel="Ask a question"
        />
      </View>
      {!compact || enabled || sent ? (
        <Text style={styles.copy}>
          {sent && !enabled
            ? `${session.speakers.join(' · ')} will see this before taking the stage.`
            : `Toggle on to pre-submit for the on-stage Q&A${user?.name ? ` — sending as ${user.name}.` : '.'}`}
        </Text>
      ) : null}
      {sent && !enabled ? (
        <Animated.View
          entering={FadeInDown.duration(240)}
          style={styles.success}
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
        >
          <View style={styles.successIcon}>
            <Check size={icon.sm} color={lightPalette.white} strokeWidth={icon.strokeWidthInline} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.successTitle}>Sent to the speaker</Text>
            <Text style={styles.successCopy}>{sent}</Text>
          </View>
        </Animated.View>
      ) : null}
      {enabled ? (
        <>
          <FormTextArea
            label="Your question"
            hint="Keep it specific so it can be answered on stage."
            value={text}
            onChangeText={setText}
            error={error}
            placeholder="What would you like them to cover?"
            style={compact ? { minHeight: 80 } : undefined}
          />
          <AuthButton label="Submit question" onPress={submit} />
        </>
      ) : null}
    </>
  );

  if (compact) {
    return <View style={styles.card}>{body}</View>;
  }

  return <Card style={styles.card}>{body}</Card>;
}
