import { Image, Text, View } from 'react-native';

import { avatarSize, font, radius, type, useThemedStyles } from '@/theme';

type Props = {
  size?: keyof typeof avatarSize;
  name?: string;
  imageUri?: string | null;
  /** Circle for people; tile for company logo placeholders. */
  shape?: 'circle' | 'tile';
  accessibilityLabel?: string;
};

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0]}${parts[1]![0]}`.toUpperCase();
}

export function Avatar({ size: s = 'md', name = 'Member', imageUri, shape = 'circle', accessibilityLabel }: Props) {
  const d = avatarSize[s];
  const label = accessibilityLabel ?? name;
  const styles = useThemedStyles((c) => ({
    wrap: {
      borderWidth: 2,
      borderColor: shape === 'tile' ? c.line : c.surface,
      backgroundColor: c.blueLight,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      overflow: 'hidden' as const,
    },
    text: { ...type.micro, fontFamily: font.semibold, color: c.blue },
    image: { width: d, height: d },
  }));

  const corner = shape === 'tile' ? radius.input : d / 2;

  return (
    <View accessibilityLabel={label} style={[styles.wrap, { width: d, height: d, borderRadius: corner }]}>
      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.image} resizeMode="cover" accessibilityIgnoresInvertColors />
      ) : (
        <Text style={[styles.text, { fontSize: d * 0.36 }]}>{initials(name)}</Text>
      )}
    </View>
  );
}
