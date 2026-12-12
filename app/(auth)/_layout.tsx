import { Redirect, Stack } from 'expo-router';

import { useStore } from '@/store';
import { useColors } from '@/theme';

export default function AuthLayout() {
  const session = useStore((s) => s.session);
  const c = useColors();
  if (session) return <Redirect href="/(drawer)/(tabs)" />;

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.surface } }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="signup" />
      <Stack.Screen name="forgot-password" />
    </Stack>
  );
}