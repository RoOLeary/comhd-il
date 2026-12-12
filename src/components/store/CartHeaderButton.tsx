import { router } from 'expo-router';
import { ShoppingBag } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { IconButton } from '@/components/ui';
import { useStore } from '@/store';
import { lightPalette, type, useThemedStyles } from '@/theme';

export function CartHeaderButton() {
  const cartCount = useStore((s) => s.cartCount);
  const styles = useThemedStyles((c) => ({
    badge: {
      position: 'absolute',
      top: 4,
      right: 4,
      minWidth: 16,
      height: 16,
      borderRadius: 8,
      backgroundColor: c.blue,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 3,
    },
    badgeText: { ...type.micro, color: lightPalette.white, fontSize: 9 },
  }));

  return (
    <View>
      <IconButton icon={ShoppingBag} accessibilityLabel="Open cart" onPress={() => router.push('/cart')} />
      {cartCount > 0 ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{cartCount > 9 ? '9+' : cartCount}</Text>
        </View>
      ) : null}
    </View>
  );
}