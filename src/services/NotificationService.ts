import PushNotification, { ReceivedNotification } from 'react-native-push-notification';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import { Platform } from 'react-native';
import { Event, Task } from '../types';

class NotificationService {
  private configured = false;

  configure() {
    if (this.configured) return;

    PushNotification.configure({
      onNotification: (notification: ReceivedNotification) => {
        console.log('Notification received:', notification);
        if (Platform.OS === 'ios') {
          notification.finish(PushNotificationIOS.FetchResult.NoData);
        }
      },
      permissions: {
        alert: true,
        badge: true,
        sound: true,
      },
      popInitialNotification: true,
      requestPermissions: Platform.OS === 'ios',
    });

    this.configured = true;
  }

  async scheduleEventReminders(event: Event) {
    if (!event.reminderTimestamps || event.reminderTimestamps.length === 0) {
      return [];
    }

    const notificationIds: string[] = [];

    for (const reminderTimestamp of event.reminderTimestamps) {
      const notificationId = `event-${event.id}-${reminderTimestamp}`;
      const reminderDate = new Date(reminderTimestamp);

      PushNotification.localNotificationSchedule({
        id: notificationId,
        channelId: 'event-reminders',
        title: event.title,
        message: event.location ? `📍 ${event.location}` : 'Upcoming event',
        date: reminderDate,
        allowWhileIdle: true,
        ...Platform.select({
          ios: {
            category: 'EVENT_REMINDER',
          },
        }),
      });

      notificationIds.push(notificationId);
    }

    return notificationIds;
  }

  async scheduleTaskReminders(task: Task) {
    if (!task.reminderTimestamps || task.reminderTimestamps.length === 0) {
      return [];
    }

    const notificationIds: string[] = [];

    for (const reminderTimestamp of task.reminderTimestamps) {
      const notificationId = `task-${task.id}-${reminderTimestamp}`;
      const reminderDate = new Date(reminderTimestamp);

      PushNotification.localNotificationSchedule({
        id: notificationId,
        channelId: 'task-reminders',
        title: task.title,
        message: task.dueDate ? `Due: ${new Date(task.dueDate).toLocaleDateString()}` : 'Task reminder',
        date: reminderDate,
        allowWhileIdle: true,
        ...Platform.select({
          ios: {
            category: 'TASK_REMINDER',
          },
        }),
      });

      notificationIds.push(notificationId);
    }

    return notificationIds;
  }

  cancelNotifications(notificationIds: string[]) {
    notificationIds.forEach(id => {
      PushNotification.cancelLocalNotification(id);
    });
  }

  cancelAllNotifications() {
    PushNotification.cancelAllLocalNotifications();
  }

  async checkPermissions(): Promise<boolean> {
    return new Promise((resolve) => {
      PushNotification.checkPermissions((permissions) => {
        resolve(permissions.alert === true);
      });
    });
  }

  async requestPermissions(): Promise<boolean> {
    return new Promise((resolve) => {
      PushNotification.requestPermissions().then((permissions) => {
        resolve(permissions.alert === true);
      });
    });
  }
}

export default new NotificationService();
