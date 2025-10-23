import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UIState, ThemeMode } from '../../types';

const initialState: UIState = {
  theme: 'auto',
  firstDayOfWeek: 0,
  timeFormat: '12h',
  dateFormat: 'MMM d, yyyy',
  defaultEventDuration: 60,
  notifications: {
    enabled: true,
    defaultReminders: [30],
  },
  gestures: {
    swipeSensitivity: 1.0,
    longPressDelay: 500,
  },
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<ThemeMode>) => {
      state.theme = action.payload;
    },
    setFirstDayOfWeek: (state, action: PayloadAction<number>) => {
      state.firstDayOfWeek = action.payload;
    },
    setTimeFormat: (state, action: PayloadAction<'12h' | '24h'>) => {
      state.timeFormat = action.payload;
    },
    setDateFormat: (state, action: PayloadAction<string>) => {
      state.dateFormat = action.payload;
    },
    setDefaultEventDuration: (state, action: PayloadAction<number>) => {
      state.defaultEventDuration = action.payload;
    },
    setDefaultCalendarId: (state, action: PayloadAction<string>) => {
      state.defaultCalendarId = action.payload;
    },
    setNotificationsEnabled: (state, action: PayloadAction<boolean>) => {
      state.notifications.enabled = action.payload;
    },
    setDefaultReminders: (state, action: PayloadAction<number[]>) => {
      state.notifications.defaultReminders = action.payload;
    },
    setSwipeSensitivity: (state, action: PayloadAction<number>) => {
      state.gestures.swipeSensitivity = action.payload;
    },
    setLongPressDelay: (state, action: PayloadAction<number>) => {
      state.gestures.longPressDelay = action.payload;
    },
  },
});

export const {
  setTheme,
  setFirstDayOfWeek,
  setTimeFormat,
  setDateFormat,
  setDefaultEventDuration,
  setDefaultCalendarId,
  setNotificationsEnabled,
  setDefaultReminders,
  setSwipeSensitivity,
  setLongPressDelay,
} = uiSlice.actions;

export default uiSlice.reducer;
