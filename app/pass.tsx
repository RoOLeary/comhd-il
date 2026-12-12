import { Maximize2, X } from 'lucide-react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Modal, ScrollView, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DemoQrCode } from '@/components/conference/DemoQrCode';
import { Badge, Card, IconButton, PressableScale, ScreenHeader, ThemedScreen } from '@/components/ui';
import { conference, passReference } from '@/data/conference';
import { useStore } from '@/store';
import { space, type, useColors, useThemedStyles } from '@/theme';

export default function PassScreen() {
  const user = useStore((s) => s.session);
  const [fullScreen, setFullScreen] = useState(false);
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const styles = useThemedStyles((palette) => ({
    content: { padding: space.lg, gap: space.lg, paddingBottom: space.xxl },
    card: { padding: space.lg, alignItems: 'center' as const, gap: space.md },
    name: { ...type.heroTitle, color: palette.navy, textAlign: 'center' as const },
    meta: { ...type.caption, color: palette.slate, textAlign: 'center' as const },
    ref: { ...type.overline, color: palette.slate },
    full: { flex: 1, backgroundColor: palette.white },
    fullInner: {
      flex: 1,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      paddingHorizontal: space.xl,
      gap: space.lg,
    },
    fullClose: {
      position: 'absolute' as const,
      right: space.lg,
      zIndex: 2,
    },
  }));

  if (!user) {
    router.replace('/(auth)/login');
    return null;
  }

  const ref = passReference(user.id);
  const qrSize = Math.max(
    220,
    Math.min(width - space.xl * 4, height - insets.top - insets.bottom - 200),
  );

  return (
    <ThemedScreen>
      <ScreenHeader
        eyebrow="Check-in"
        title="Badge pass"
        right={
          <IconButton
            icon={Maximize2}
            accessibilityLabel="Show badge full screen"
            onPress={() => setFullScreen(true)}
          />
        }
      />
      <ScrollView contentContainerStyle={styles.content}>
        <PressableScale
          accessibilityRole="button"
          accessibilityLabel="Show badge full screen"
          onPress={() => setFullScreen(true)}
          scaleTo={0.99}
        >
          <Card style={styles.card}>
            <Text style={styles.ref}>{conference.name}</Text>
            <DemoQrCode value={ref} size={200} />
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.meta}>
              {user.role} · {user.email}
            </Text>
            <Badge label={ref} tone="neutral" />
            <Text style={styles.meta}>Tap to present full screen at session doors, the media lounge, and partner events.</Text>
          </Card>
        </PressableScale>
      </ScrollView>

      <Modal
        visible={fullScreen}
        animationType="fade"
        presentationStyle="fullScreen"
        onRequestClose={() => setFullScreen(false)}
        statusBarTranslucent
      >
        <StatusBar style="dark" />
        <View style={styles.full}>
          <View style={[styles.fullClose, { top: insets.top + space.sm }]}>
            <IconButton
              icon={X}
              accessibilityLabel="Close full screen badge"
              onPress={() => setFullScreen(false)}
              style={{ backgroundColor: c.white, borderColor: c.line }}
            />
          </View>
          <View style={[styles.fullInner, { paddingTop: insets.top + space.xl, paddingBottom: insets.bottom + space.xl }]}>
            <Text style={styles.ref}>{conference.name}</Text>
            <DemoQrCode value={ref} size={qrSize} />
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.meta}>
              {user.role} · {user.email}
            </Text>
            <Badge label={ref} tone="neutral" />
          </View>
        </View>
      </Modal>
    </ThemedScreen>
  );
}
