import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import type { ConferenceSession } from '@/data/conference';
import { formatSessionTime } from '@/data/conference';

const CHANNEL_ID = 'session-reminders';
const LEAD_MS = 10 * 60 * 1000;

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export async function ensureReminderPermissions(): Promise<boolean> {
  const current = await Notifications.getPermissionsAsync();
  const status = current.granted ? 'granted' : (await Notifications.requestPermissionsAsync()).status;
  if (status !== 'granted') return false;

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: 'Session reminders',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }
  return true;
}

export async function scheduleSessionReminder(session: ConferenceSession): Promise<string | null> {
  const allowed = await ensureReminderPermissions();
  if (!allowed) return null;

  const fireAt = Date.parse(session.startAt) - LEAD_MS;
  const now = Date.now();
  const inFuture = fireAt > now + 1500;

  return Notifications.scheduleNotificationAsync({
    content: {
      title: session.title,
      body: inFuture
        ? `Starts in 10 min · ${session.room}`
        : `${formatSessionTime(session.startAt)} · ${session.room}`,
      data: { sessionId: session.id },
    },
    trigger: inFuture
      ? {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: new Date(fireAt),
          channelId: Platform.OS === 'android' ? CHANNEL_ID : undefined,
        }
      : {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: 4,
          channelId: Platform.OS === 'android' ? CHANNEL_ID : undefined,
        },
  });
}

export async function cancelSessionReminder(notificationId: string): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(notificationId);
}
