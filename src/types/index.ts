export interface Event {
  id: string;
  title: string;
  description?: string;
  startDate: string;
  endDate: string;
  isAllDay: boolean;
  location?: string;
  locationCoordinates?: {
    latitude: number;
    longitude: number;
  };
  color?: string;
  calendarId: string;
  recurrenceRule?: string;
  recurrenceId?: string;
  reminderTimestamps?: number[];
  notificationIds?: string[];
  attachments?: Attachment[];
  url?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string;
}

export interface Calendar {
  id: string;
  name: string;
  color: string;
  icon?: string;
  isVisible: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  dueDate?: string;
  completed: boolean;
  completedAt?: string;
  priority: 0 | 1 | 2 | 3; // 0=none, 1=low, 2=medium, 3=high
  calendarId: string;
  reminderTimestamps?: number[];
  subtasks?: SubTask[];
  createdAt: string;
  updatedAt: string;
}

export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Attachment {
  id: string;
  filename: string;
  uri: string;
  type: string;
  size: number;
}

export type ViewMode = 'month' | 'week' | 'day' | 'agenda' | 'year';

export type ThemeMode = 'light' | 'dark' | 'auto';

export interface CalendarState {
  selectedDate: string;
  viewMode: ViewMode;
  events: { [eventId: string]: Event };
  calendars: { [calendarId: string]: Calendar };
  tasks: { [taskId: string]: Task };
  filters: {
    selectedCalendars: string[];
    showCompleted: boolean;
  };
}

export interface UIState {
  theme: ThemeMode;
  firstDayOfWeek: number; // 0-6, 0=Sunday
  timeFormat: '12h' | '24h';
  dateFormat: string;
  defaultEventDuration: number; // minutes
  defaultCalendarId?: string;
  notifications: {
    enabled: boolean;
    defaultReminders: number[]; // minutes before
  };
  gestures: {
    swipeSensitivity: number;
    longPressDelay: number;
  };
}

export interface IAPState {
  isPremium: boolean;
  purchasedFeatures: string[];
  subscriptionStatus?: {
    productId: string;
    purchaseDate: string;
    expirationDate?: string;
  };
}

export interface SyncState {
  lastSyncTimestamp?: number;
  pendingChanges: any[];
}

export interface RootState {
  calendar: CalendarState;
  ui: UIState;
  iap: IAPState;
  sync: SyncState;
}

export interface RecurrenceOptions {
  frequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
  interval: number;
  daysOfWeek?: number[]; // 0-6
  endDate?: string;
  occurrences?: number;
}
