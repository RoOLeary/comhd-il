import { useMemo } from 'react';
import { View } from 'react-native';

import Svg, { Rect } from 'react-native-svg';

import { useColors, useThemedStyles } from '@/theme';

/** Deterministic faux QR from a badge reference (not scannable). */
export function DemoQrCode({ value, size: qrSize = 168 }: { value: string; size?: number }) {
  const c = useColors();
  const styles = useThemedStyles(() => ({
    wrap: {
      alignSelf: 'center' as const,
      padding: 12,
      backgroundColor: c.white,
      borderWidth: 2,
      borderColor: c.navy,
    },
  }));
  const cells = useMemo(() => buildMatrix(value, 21), [value]);
  const cell = qrSize / cells.length;

  return (
    <View style={styles.wrap} accessibilityLabel="Conference badge QR code">
      <Svg width={qrSize} height={qrSize}>
        <Rect width={qrSize} height={qrSize} fill={c.white} />
        {cells.map((row, y) =>
          row.map((on, x) =>
            on ? (
              <Rect
                key={`${x}-${y}`}
                x={x * cell}
                y={y * cell}
                width={cell}
                height={cell}
                fill={c.navy}
              />
            ) : null,
          ),
        )}
      </Svg>
    </View>
  );
}

function buildMatrix(seed: string, n: number): boolean[][] {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  const next = () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return (h >>> 0) / 0xffffffff;
  };
  const m = Array.from({ length: n }, () => Array.from({ length: n }, () => next() > 0.52));
  stampFinder(m, 0, 0);
  stampFinder(m, n - 7, 0);
  stampFinder(m, 0, n - 7);
  return m;
}

function stampFinder(m: boolean[][], ox: number, oy: number) {
  for (let y = 0; y < 7; y++) {
    for (let x = 0; x < 7; x++) {
      const edge = x === 0 || x === 6 || y === 0 || y === 6;
      const inner = x >= 2 && x <= 4 && y >= 2 && y <= 4;
      m[oy + y]![ox + x] = edge || inner;
    }
  }
}