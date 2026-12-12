import { Check } from 'lucide-react-native';
import { ActivityIndicator, Text, View } from 'react-native';

import { PressableScale } from '@/components/ui';
import { icon, lightPalette, radius, size, space, type, useColors, useThemedStyles } from '@/theme';

type Props = {
  label: string;
  onPress: () => void;
  loading?: boolean;
  success?: boolean;
  variant?: 'primary' | 'ghost';
};

export function AuthButton({ label, onPress, loading, success, variant = 'primary' }: Props) {
  const c = useColors();
  const primary = variant === 'primary';
  const styles = useThemedStyles((palette) => ({
    btn: {
      minHeight: size.touch,
      borderRadius: radius.field,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: space.lg,
    },
    row: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.sm },
    primary: { backgroundColor: palette.blue },
    ghost: { backgroundColor: palette.white, borderWidth: size.hairline, borderColor: palette.line },
    success: { backgroundColor: palette.success },
    disabled: { opacity: 0.7 },
    primaryText: { color: lightPalette.white },
    ghostText: { color: palette.navy },
  }));

  return (
    <PressableScale
      onPress={onPress}
      disabled={loading || success}
      style={[
        styles.btn,
        success ? styles.success : primary ? styles.primary : styles.ghost,
        loading && styles.disabled,
      ]}
      pressedBg={success ? c.success : primary ? c.blueDark : c.tint}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: loading || success }}
    >
      {loading ? (
        <ActivityIndicator color={primary ? lightPalette.white : c.navy} />
      ) : success ? (
        <View style={styles.row}>
          <Check size={icon.inline} color={lightPalette.white} strokeWidth={icon.strokeWidthInline} />
          <Text style={[type.textButton, styles.primaryText]}>{label}</Text>
        </View>
      ) : (
        <Text style={[type.textButton, primary ? styles.primaryText : styles.ghostText]}>{label}</Text>
      )}
    </PressableScale>
  );
}