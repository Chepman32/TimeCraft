import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CalendarState, Event, Calendar, Task, ViewMode } from '../../types';

const initialState: CalendarState = {
  selectedDate: new Date().toISOString(),
  viewMode: 'month',
  events: {},
  calendars: {},
  tasks: {},
  filters: {
    selectedCalendars: [],
    showCompleted: true,
  },
};

const calendarSlice = createSlice({
  name: 'calendar',
  initialState,
  reducers: {
    setSelectedDate: (state, action: PayloadAction<string>) => {
      state.selectedDate = action.payload;
    },
    setViewMode: (state, action: PayloadAction<ViewMode>) => {
      state.viewMode = action.payload;
    },
    addEvent: (state, action: PayloadAction<Event>) => {
      state.events[action.payload.id] = action.payload;
    },
    updateEvent: (state, action: PayloadAction<Event>) => {
      state.events[action.payload.id] = action.payload;
    },
    deleteEvent: (state, action: PayloadAction<string>) => {
      delete state.events[action.payload];
    },
    setEvents: (state, action: PayloadAction<Event[]>) => {
      state.events = {};
      action.payload.forEach(event => {
        state.events[event.id] = event;
      });
    },
    addCalendar: (state, action: PayloadAction<Calendar>) => {
      state.calendars[action.payload.id] = action.payload;
    },
    updateCalendar: (state, action: PayloadAction<Calendar>) => {
      state.calendars[action.payload.id] = action.payload;
    },
    deleteCalendar: (state, action: PayloadAction<string>) => {
      delete state.calendars[action.payload];
    },
    setCalendars: (state, action: PayloadAction<Calendar[]>) => {
      state.calendars = {};
      action.payload.forEach(calendar => {
        state.calendars[calendar.id] = calendar;
      });
    },
    addTask: (state, action: PayloadAction<Task>) => {
      state.tasks[action.payload.id] = action.payload;
    },
    updateTask: (state, action: PayloadAction<Task>) => {
      state.tasks[action.payload.id] = action.payload;
    },
    deleteTask: (state, action: PayloadAction<string>) => {
      delete state.tasks[action.payload];
    },
    setTasks: (state, action: PayloadAction<Task[]>) => {
      state.tasks = {};
      action.payload.forEach(task => {
        state.tasks[task.id] = task;
      });
    },
    toggleCalendarFilter: (state, action: PayloadAction<string>) => {
      const index = state.filters.selectedCalendars.indexOf(action.payload);
      if (index >= 0) {
        state.filters.selectedCalendars.splice(index, 1);
      } else {
        state.filters.selectedCalendars.push(action.payload);
      }
    },
    setCalendarFilters: (state, action: PayloadAction<string[]>) => {
      state.filters.selectedCalendars = action.payload;
    },
    toggleShowCompleted: (state) => {
      state.filters.showCompleted = !state.filters.showCompleted;
    },
  },
});

export const {
  setSelectedDate,
  setViewMode,
  addEvent,
  updateEvent,
  deleteEvent,
  setEvents,
  addCalendar,
  updateCalendar,
  deleteCalendar,
  setCalendars,
  addTask,
  updateTask,
  deleteTask,
  setTasks,
  toggleCalendarFilter,
  setCalendarFilters,
  toggleShowCompleted,
} = calendarSlice.actions;

export default calendarSlice.reducer;
