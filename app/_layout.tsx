import {
  Outfit_400Regular,
  Outfit_500Medium,
  Outfit_600SemiBold,
  Outfit_700Bold,
  useFonts,
} from '@expo-google-fonts/outfit';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppBootSplash } from '@/components/ui/AppBootSplash';
import { AppearanceSync, useColors, useDarkMode } from '@/theme';

void SplashScreen.preventAutoHideAsync();

function RootShell() {
  const darkMode = useDarkMode();
  const c = useColors();

  return (
    <View style={{ flex: 1, backgroundColor: c.surface }}>
      <AppearanceSync />
      <StatusBar style={darkMode ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: c.surface },
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(drawer)" />
        <Stack.Screen name="search" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="speakers" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="attendees" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="companies" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="speaker/[id]" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="attendee/[id]" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="company/[id]" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="chat/[id]" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="connect-socials" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="pass" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="scan" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="network" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="lounge" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="event/[id]" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="ask/[id]" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="news/[id]" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="edit-profile" />
        <Stack.Screen name="help-feedback" />
      </Stack>
    </View>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({ Outfit_400Regular, Outfit_500Medium, Outfit_600SemiBold, Outfit_700Bold });

  useEffect(() => {
    if (loaded || error) void SplashScreen.hideAsync();
  }, [loaded, error]);

  if (!loaded && !error) {
    return <AppBootSplash onReady={() => void SplashScreen.hideAsync()} />;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <RootShell />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}