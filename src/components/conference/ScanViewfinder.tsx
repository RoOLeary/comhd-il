import { ScanLine } from 'lucide-react-native';
import { type ReactNode } from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { icon, radius, space, type, useColors, useThemedStyles } from '@/theme';

const FRAME_SIZE = 248;

type Props = {
  children: ReactNode;
  hint: string;
  busy?: boolean;
};

function Corner({ style }: { style: object }) {
  return <View style={style} />;
}

export function ScanViewfinder({ children, hint, busy }: Props) {
  const c = useColors();
  const { width } = useWindowDimensions();
  const side = Math.max(0, (width - FRAME_SIZE) / 2);

  const styles = useThemedStyles((palette) => ({
    root: { flex: 1, backgroundColor: palette.navy },
    dim: { backgroundColor: palette.overlay },
    row: { flexDirection: 'row' as const },
    side: { width: side, backgroundColor: palette.overlay },
    frame: { width: FRAME_SIZE, height: FRAME_SIZE, position: 'relative' as const },
    corner: {
      position: 'absolute' as const,
      width: 28,
      height: 28,
      borderColor: palette.white,
    },
    tl: { top: 0, left: 0, borderTopWidth: 3, borderLeftWidth: 3, borderTopLeftRadius: radius.input },
    tr: { top: 0, right: 0, borderTopWidth: 3, borderRightWidth: 3, borderTopRightRadius: radius.input },
    bl: { bottom: 0, left: 0, borderBottomWidth: 3, borderLeftWidth: 3, borderBottomLeftRadius: radius.input },
    br: { bottom: 0, right: 0, borderBottomWidth: 3, borderRightWidth: 3, borderBottomRightRadius: radius.input },
    hintPill: {
      position: 'absolute' as const,
      top: space.lg,
      left: space.lg,
      right: space.lg,
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      gap: space.sm,
      paddingHorizontal: space.md,
      paddingVertical: space.sm,
      borderRadius: radius.pill,
      backgroundColor: palette.whiteA85,
    },
    hintText: { ...type.captionMedium, color: palette.navy, flex: 1 },
    status: {
      position: 'absolute' as const,
      bottom: space.lg,
      alignSelf: 'center' as const,
      paddingHorizontal: space.md,
      paddingVertical: space.xs,
      borderRadius: radius.pill,
      backgroundColor: busy ? palette.blue : palette.whiteA80,
    },
    statusText: {
      ...type.micro,
      color: busy ? palette.white : palette.navy,
    },
  }));

  return (
    <View style={styles.root}>
      <View style={[StyleSheet.absoluteFill, { zIndex: 0 }]}>{children}</View>
      <View style={[StyleSheet.absoluteFill, { zIndex: 1 }]} pointerEvents="box-none">
        <View style={[styles.dim, { flex: 1 }]} />
        <View style={styles.row}>
          <View style={styles.side} />
          <View style={styles.frame}>
            <Corner style={[styles.corner, styles.tl]} />
            <Corner style={[styles.corner, styles.tr]} />
            <Corner style={[styles.corner, styles.bl]} />
            <Corner style={[styles.corner, styles.br]} />
          </View>
          <View style={styles.side} />
        </View>
        <View style={[styles.dim, { flex: 1 }]} />
        <View style={styles.hintPill} pointerEvents="none">
          <ScanLine size={icon.sm} color={c.blue} strokeWidth={icon.strokeWidth} />
          <Text style={styles.hintText}>{hint}</Text>
        </View>
        <View style={styles.status} pointerEvents="none">
          <Text style={styles.statusText}>{busy ? 'Hold still…' : 'Ready to scan'}</Text>
        </View>
      </View>
    </View>
  );
}
