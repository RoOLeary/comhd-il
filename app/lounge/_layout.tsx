import { Stack } from 'expo-router';

import { useColors } from '@/theme';

export default function LoungeLayout() {
  const c = useColors();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: c.surface },
        animation: 'slide_from_right',
      }}
    />
  );
}