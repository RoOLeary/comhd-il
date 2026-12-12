import { Instagram, Linkedin, Share2 } from 'lucide-react-native';
import { Alert, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ActionRow } from '@/components/settings/SettingRows';
import { Card, ScreenHeader, SectionLabel, ThemedScreen } from '@/components/ui';
import { useStore } from '@/store';
import type { SocialNetwork } from '@/store/types';
import { space, useThemedStyles } from '@/theme';

const NETWORKS: {
  id: SocialNetwork;
  icon: typeof Linkedin;
  title: string;
  idle: string;
}[] = [
  { id: 'linkedin', icon: Linkedin, title: 'LinkedIn', idle: 'Share your professional profile' },
  { id: 'x', icon: Share2, title: 'X', idle: 'Post and find other delegates' },
  { id: 'instagram', icon: Instagram, title: 'Instagram', idle: 'Stories and event photos' },
];

export default function ConnectSocialsScreen() {
  const insets = useSafeAreaInsets();
  const connected = useStore((s) => s.connectedSocials);
  const setSocialConnected = useStore((s) => s.setSocialConnected);
  const styles = useThemedStyles(() => ({
    content: { paddingHorizontal: space.lg, paddingTop: space.sm, gap: space.lg },
    card: { overflow: 'hidden' as const },
  }));

  const toggle = (network: (typeof NETWORKS)[number]) => {
    const on = connected[network.id];
    if (on) {
      Alert.alert(`Disconnect ${network.title}?`, 'Your profile will no longer show this account to other delegates.', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Disconnect', style: 'destructive', onPress: () => setSocialConnected(network.id, false) },
      ]);
      return;
    }
    Alert.alert(`Connect ${network.title}`, 'This demo stores the connection on device only — no live OAuth.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Connect', onPress: () => setSocialConnected(network.id, true) },
    ]);
  };

  return (
    <ThemedScreen>
      <ScreenHeader eyebrow="Account" title="Connect Socials" />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + space.xl }]}
        showsVerticalScrollIndicator={false}
      >
        <View>
          <SectionLabel>Accounts</SectionLabel>
          <Card style={styles.card}>
            {NETWORKS.map((network, i) => {
              const on = connected[network.id];
              return (
                <ActionRow
                  key={network.id}
                  icon={network.icon}
                  title={network.title}
                  subtitle={on ? 'Connected' : network.idle}
                  onPress={() => toggle(network)}
                  chevron
                  divider={i > 0}
                />
              );
            })}
          </Card>
        </View>
      </ScrollView>
    </ThemedScreen>
  );
}
