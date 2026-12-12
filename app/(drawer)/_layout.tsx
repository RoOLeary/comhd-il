import { Redirect } from 'expo-router';
import { Drawer } from 'expo-router/drawer';

import { AppDrawerContent } from '@/components/nav/AppDrawerContent';
import { useStore } from '@/store';
import { useColors } from '@/theme';

export default function DrawerLayout() {
  const session = useStore((s) => s.session);
  const c = useColors();

  if (!session) return <Redirect href="/(auth)/login" />;

  return (
    <Drawer
      drawerContent={(props) => <AppDrawerContent navigation={props.navigation} />}
      screenOptions={{
        headerShown: false,
        drawerType: 'front',
        drawerStyle: { width: 300, backgroundColor: c.surface },
        overlayColor: c.overlay,
        sceneStyle: { backgroundColor: c.surface },
      }}
    >
      <Drawer.Screen name="(tabs)" options={{ drawerItemStyle: { display: 'none' }, title: 'Home' }} />
    </Drawer>
  );
}