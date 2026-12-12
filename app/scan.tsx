import { useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';
import { Flashlight, FlashlightOff } from 'lucide-react-native';
import { useCallback, useEffect, useState } from 'react';
import { Linking, Platform, ScrollView, Text, View } from 'react-native';

import { AuthButton } from '@/components/auth/AuthButton';
import { QrCameraScanner } from '@/components/conference/QrCameraScanner';
import { Badge, Card, IconButton, Pill, ScreenHeader, ThemedScreen } from '@/components/ui';
import { passReference } from '@/data/conference';
import { useStore } from '@/store';
import { card, radius, shadowCard, space, type, useThemedStyles } from '@/theme';

const SCAN_COOLDOWN_MS = 2200;

export default function ScanScreen() {
  const user = useStore((s) => s.session);
  const addNetworkContact = useStore((s) => s.addNetworkContact);
  const [permission, requestPermission] = useCameraPermissions();
  const [lastValue, setLastValue] = useState<string | null>(null);
  const [networkStatus, setNetworkStatus] = useState<'saved' | 'already' | 'own' | null>(null);
  const [scanPaused, setScanPaused] = useState(false);
  const [torch, setTorch] = useState(false);
  const styles = useThemedStyles((palette) => ({
    flex: { flex: 1 },
    scroll: { padding: space.lg, gap: space.lg, paddingBottom: space.xxl },
    sheet: {
      ...card,
      ...shadowCard,
      margin: space.lg,
      marginTop: 0,
      padding: space.lg,
      gap: space.md,
      backgroundColor: palette.white,
      borderTopLeftRadius: radius.card,
      borderTopRightRadius: radius.card,
    },
    sheetTitle: { ...type.bodySemibold, color: palette.navy },
    payload: { ...type.body, color: palette.navy },
    meta: { ...type.caption, color: palette.slate },
    row: { flexDirection: 'row' as const, alignItems: 'center' as const, justifyContent: 'space-between' as const },
    badges: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: space.xs },
    footerActions: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: space.sm },
  }));

  useEffect(() => {
    if (!user) router.replace('/(auth)/login');
  }, [user]);

  const onScan = useCallback(
    (data: string) => {
      setLastValue(data);
      setScanPaused(true);
      const result = addNetworkContact(data);
      if (result.own) setNetworkStatus('own');
      else if (result.already) setNetworkStatus('already');
      else if (result.ok) setNetworkStatus('saved');
      else setNetworkStatus(null);
    },
    [addNetworkContact],
  );

  useEffect(() => {
    if (!scanPaused) return;
    const timer = setTimeout(() => setScanPaused(false), SCAN_COOLDOWN_MS);
    return () => clearTimeout(timer);
  }, [scanPaused, lastValue]);

  const clearScan = () => {
    setLastValue(null);
    setNetworkStatus(null);
    setScanPaused(false);
  };

  if (!user) return null;

  const ownRef = passReference(user.id);
  const isOwnBadge = lastValue === ownRef;
  const looksLikeBadge = lastValue?.startsWith('NS26-') ?? false;

  const showTorch = permission?.granted && Platform.OS !== 'web';
  const headerRight = showTorch ? (
    <IconButton
      icon={torch ? FlashlightOff : Flashlight}
      accessibilityLabel={torch ? 'Turn torch off' : 'Turn torch on'}
      onPress={() => setTorch((on) => !on)}
    />
  ) : undefined;

  const permissionBody = (
    <ScrollView contentContainerStyle={styles.scroll}>
      <Card style={{ padding: space.lg, gap: space.md }}>
        <Text style={styles.sheetTitle}>Camera access</Text>
        <Text style={styles.meta}>
          The scanner uses your device camera to read QR codes in real time. Permission is only used on this screen.
        </Text>
        {permission?.canAskAgain === false ? (
          <Text style={styles.meta}>Enable camera for comhdháil in Settings, then return here.</Text>
        ) : null}
        {permission?.canAskAgain !== false ? (
          <AuthButton label="Allow camera" onPress={() => void requestPermission()} />
        ) : (
          <AuthButton label="Open settings" onPress={() => void Linking.openSettings()} />
        )}
        <Pill size="sm" variant="outline" label="Show my badge instead" onPress={() => router.push('/pass')} />
      </Card>
    </ScrollView>
  );

  const scannerBody = (
    <View style={styles.flex}>
      <QrCameraScanner
        hint="Live view — align any delegate badge or session QR inside the frame."
        enableTorch={torch}
        paused={scanPaused}
        onScan={onScan}
      />
      <View style={styles.sheet}>
        <View style={styles.row}>
          <Text style={styles.sheetTitle}>{lastValue ? 'Scanned' : 'Live scanner'}</Text>
          {lastValue ? <Badge label="OK" tone="success" /> : <Badge label="Watching" tone="accent" />}
        </View>
        {lastValue ? (
          <>
            <Text style={styles.payload} selectable numberOfLines={4}>
              {lastValue}
            </Text>
            <View style={styles.badges}>
              {isOwnBadge ? <Badge label="Your badge" tone="success" /> : null}
              {!isOwnBadge && looksLikeBadge ? <Badge label="Delegate badge" tone="accent" /> : null}
              {!looksLikeBadge && !isOwnBadge ? <Badge label="Other QR" tone="neutral" /> : null}
              {networkStatus === 'saved' ? <Badge label="Saved to My Network" tone="success" /> : null}
              {networkStatus === 'already' ? <Badge label="Already in My Network" tone="accent" /> : null}
            </View>
          </>
        ) : (
          <Text style={styles.meta}>
            Point at a check-in poster, exhibitor display, or another delegate&apos;s badge pass. Scanning runs
            continuously until a code is read.
          </Text>
        )}
        <View style={styles.footerActions}>
          <Pill size="sm" variant="outline" label="My badge" onPress={() => router.push('/pass')} />
          {networkStatus === 'saved' || networkStatus === 'already' ? (
            <Pill size="sm" variant="outline" label="My Network" onPress={() => router.push('/network')} />
          ) : null}
          {lastValue ? (
            <Pill size="sm" variant="ghostNavy" label="Scan again" onPress={clearScan} />
          ) : null}
        </View>
      </View>
    </View>
  );

  const body = permission?.granted ? scannerBody : permissionBody;

  return (
    <ThemedScreen edges={['top', 'bottom']}>
      <ScreenHeader eyebrow="Check-in" title="Scan QR" right={headerRight} />
      {body}
    </ThemedScreen>
  );
}