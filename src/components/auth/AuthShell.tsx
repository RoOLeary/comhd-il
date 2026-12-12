import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, Text, View } from 'react-native';

import { ThemedScreen } from '@/components/ui';
import { radius, space, type, useThemedStyles } from '@/theme';

type Props = {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
};

export function AuthShell({ title, subtitle, children, footer }: Props) {
  const styles = useThemedStyles((c) => ({
    flex: { flex: 1 },
    content: { paddingHorizontal: space.lg, paddingTop: space.xl, paddingBottom: space.xxl, gap: space.md },
    brand: { alignItems: 'center', gap: space.sm, marginBottom: space.sm },
    mark: {
      width: 56,
      height: 56,
      borderRadius: radius.card,
      backgroundColor: c.navy,
      alignItems: 'center',
      justifyContent: 'center',
    },
    glyph: { fontSize: 22, color: c.inverse },
    eyebrow: { ...type.overline, color: c.slate },
    title: { ...type.greeting, color: c.navy, textAlign: 'center' as const },
    subtitle: { ...type.body, color: c.slate, textAlign: 'center' as const, marginBottom: space.sm },
    form: { gap: space.md },
    footer: { marginTop: space.lg, alignItems: 'center', gap: space.sm },
  }));

  return (
    <ThemedScreen edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={styles.flex} behavior="padding">
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.brand}>
            <View style={styles.mark}>
              <Text style={styles.glyph}>◆</Text>
            </View>
            <Text style={styles.eyebrow}>App scaffold</Text>
          </View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
          <View style={styles.form}>{children}</View>
          {footer ? <View style={styles.footer}>{footer}</View> : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </ThemedScreen>
  );
}