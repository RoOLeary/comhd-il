import { router } from 'expo-router';
import { QrCode, ScanLine, Search } from 'lucide-react-native';
import { View } from 'react-native';

import { IconButton } from '@/components/ui';
import { space } from '@/theme';

export function BadgeHeaderActions() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.xs }}>
      <IconButton icon={Search} accessibilityLabel="Search directory" onPress={() => router.push('/search')} />
      <IconButton
        icon={ScanLine}
        accessibilityLabel="Scan QR code"
        onPress={() => router.push('/scan')}
      />
      <IconButton icon={QrCode} accessibilityLabel="Badge pass" onPress={() => router.push('/pass')} />
    </View>
  );
}