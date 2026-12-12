import { CameraView, type BarcodeScanningResult, type CameraMountError } from 'expo-camera';
import { usePathname } from 'expo-router';
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ActivityIndicator, Platform, StyleSheet, Text, View } from 'react-native';

import { ScanViewfinder } from '@/components/conference/ScanViewfinder';
import { AuthButton } from '@/components/auth/AuthButton';
import { passReference } from '@/data/conference';
import { space, type, useThemedStyles } from '@/theme';

const DUPLICATE_MS = 1500;
const SAMPLE_PAYLOAD = passReference('scanner-demo');

type Props = {
  onScan: (data: string) => void;
  /** When true, ignores frames (e.g. brief cooldown after a read). */
  paused?: boolean;
  enableTorch?: boolean;
  hint?: string;
};

export function QrCameraScanner({
  onScan,
  paused = false,
  enableTorch = false,
  hint = 'Centre the QR inside the frame.',
}: Props) {
  const pathname = usePathname();
  const focused = pathname === '/scan';
  const liveCamera = focused && Platform.OS !== 'web';
  const styles = useThemedStyles((palette) => ({
    flex: { flex: 1, minHeight: 280 },
    status: {
      ...StyleSheet.absoluteFill,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      backgroundColor: palette.navy,
      padding: space.lg,
      gap: space.md,
      zIndex: 2,
    },
    statusText: { ...type.body, color: palette.white, textAlign: 'center' as const },
    statusSub: { ...type.caption, color: palette.whiteA80, textAlign: 'center' as const },
  }));

  const [cameraReady, setCameraReady] = useState(false);
  const [mountError, setMountError] = useState<string | null>(null);
  const lastPayloadRef = useRef<string | null>(null);
  const lastAtRef = useRef(0);

  useEffect(() => {
    if (focused) {
      setCameraReady(false);
      setMountError(null);
    }
  }, [focused]);

  const handleBarcode = useCallback(
    (result: BarcodeScanningResult) => {
      if (!focused || paused) return;
      const data = result.data?.trim();
      if (!data) return;

      const now = Date.now();
      if (data === lastPayloadRef.current && now - lastAtRef.current < DUPLICATE_MS) {
        return;
      }

      lastPayloadRef.current = data;
      lastAtRef.current = now;
      onScan(data);
    },
    [focused, onScan, paused],
  );

  const handleMountError = useCallback((event: CameraMountError) => {
    setMountError(event.message || 'Could not open the camera.');
    setCameraReady(false);
  }, []);

  const unavailable = (message: string) => (
    <View style={[styles.flex, styles.status]}>
      <Text style={styles.statusText}>Camera unavailable</Text>
      <Text style={styles.statusSub}>{message}</Text>
      <AuthButton label="Use sample badge" onPress={() => onScan(SAMPLE_PAYLOAD)} />
    </View>
  );

  if (!focused) {
    return <View style={styles.flex} />;
  }

  if (!liveCamera) {
    return unavailable('Live scanning needs a phone or tablet. You can still try a sample badge payload.');
  }

  if (mountError) {
    return unavailable(
      `${mountError}. The iOS Simulator has no camera — use a physical device, or try a sample badge.`,
    );
  }

  return (
    <View style={styles.flex}>
      <CameraErrorBoundary fallback={(message) => unavailable(message)}>
        <ScanViewfinder hint={hint} busy={paused}>
          <CameraView
            style={StyleSheet.absoluteFill}
            facing="back"
            enableTorch={enableTorch && cameraReady}
            barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
            onCameraReady={() => {
              setCameraReady(true);
              setMountError(null);
            }}
            onMountError={handleMountError}
            onBarcodeScanned={paused ? undefined : handleBarcode}
          />
          {!cameraReady ? (
            <View style={styles.status} pointerEvents="none">
              <ActivityIndicator color="#fff" />
              <Text style={styles.statusText}>Starting camera…</Text>
            </View>
          ) : null}
        </ScanViewfinder>
      </CameraErrorBoundary>
    </View>
  );
}

type BoundaryProps = {
  children: ReactNode;
  fallback: (message: string) => ReactNode;
};

type BoundaryState = { message: string | null };

class CameraErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { message: null };

  static getDerivedStateFromError(error: Error): BoundaryState {
    return { message: error.message || 'Camera failed to start.' };
  }

  render() {
    if (this.state.message) return this.props.fallback(this.state.message);
    return this.props.children;
  }
}
