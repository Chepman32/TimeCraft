import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addWeeks,
  addMonths,
  addYears,
  isSameDay,
  isSameMonth,
  isToday,
  isTomorrow,
  isYesterday,
  parseISO,
  startOfDay,
  endOfDay,
  differenceInMinutes,
  addMinutes,
  isAfter,
  isBefore,
  isWithinInterval,
} from 'date-fns';

export const formatDate = (date: Date | string, formatStr: string = 'yyyy-MM-dd'): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, formatStr);
};

export const formatTime = (date: Date | string, is24Hour: boolean = false): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, is24Hour ? 'HH:mm' : 'h:mm a');
};

export const formatDateTime = (date: Date | string, is24Hour: boolean = false): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  const timeFormat = is24Hour ? 'HH:mm' : 'h:mm a';
  return format(dateObj, `MMM d, yyyy 'at' ${timeFormat}`);
};

export const getRelativeDateString = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;

  if (isToday(dateObj)) return 'Today';
  if (isTomorrow(dateObj)) return 'Tomorrow';
  if (isYesterday(dateObj)) return 'Yesterday';

  return format(dateObj, 'MMM d');
};

export const getMonthDays = (date: Date, firstDayOfWeek: number = 0): Date[] => {
  const start = startOfWeek(startOfMonth(date), { weekStartsOn: firstDayOfWeek as 0 | 1 | 2 | 3 | 4 | 5 | 6 });
  const end = endOfWeek(endOfMonth(date), { weekStartsOn: firstDayOfWeek as 0 | 1 | 2 | 3 | 4 | 5 | 6 });

  const days: Date[] = [];
  let currentDay = start;

  while (isBefore(currentDay, end) || isSameDay(currentDay, end)) {
    days.push(currentDay);
    currentDay = addDays(currentDay, 1);
  }

  return days;
};

export const getWeekDays = (date: Date, firstDayOfWeek: number = 0): Date[] => {
  const start = startOfWeek(date, { weekStartsOn: firstDayOfWeek as 0 | 1 | 2 | 3 | 4 | 5 | 6 });

  const days: Date[] = [];
  for (let i = 0; i < 7; i++) {
    days.push(addDays(start, i));
  }

  return days;
};

export const getHoursOfDay = (): number[] => {
  return Array.from({ length: 24 }, (_, i) => i);
};

export const calculateEventDuration = (startDate: string, endDate: string): number => {
  return differenceInMinutes(parseISO(endDate), parseISO(startDate));
};

export const isEventInRange = (
  eventStart: string,
  eventEnd: string,
  rangeStart: Date,
  rangeEnd: Date
): boolean => {
  const start = parseISO(eventStart);
  const end = parseISO(eventEnd);

  return (
    isWithinInterval(start, { start: rangeStart, end: rangeEnd }) ||
    isWithinInterval(end, { start: rangeStart, end: rangeEnd }) ||
    (isBefore(start, rangeStart) && isAfter(end, rangeEnd))
  );
};

export const roundToNearest15Minutes = (date: Date): Date => {
  const minutes = date.getMinutes();
  const roundedMinutes = Math.round(minutes / 15) * 15;
  const newDate = new Date(date);
  newDate.setMinutes(roundedMinutes);
  newDate.setSeconds(0);
  newDate.setMilliseconds(0);
  return newDate;
};

export const getTimeSlots = (intervalMinutes: number = 30): string[] => {
  const slots: string[] = [];
  let current = startOfDay(new Date());
  const end = endOfDay(new Date());

  while (isBefore(current, end)) {
    slots.push(format(current, 'HH:mm'));
    current = addMinutes(current, intervalMinutes);
  }

  return slots;
};

export const parseDateString = (dateStr: string): Date | null => {
  const lowerStr = dateStr.toLowerCase().trim();
  const now = new Date();

  if (lowerStr === 'today') return startOfDay(now);
  if (lowerStr === 'tomorrow') return startOfDay(addDays(now, 1));
  if (lowerStr === 'yesterday') return startOfDay(addDays(now, -1));

  if (lowerStr.includes('next')) {
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const dayIndex = days.findIndex(day => lowerStr.includes(day));

    if (dayIndex !== -1) {
      const currentDay = now.getDay();
      const daysUntil = (dayIndex - currentDay + 7) % 7 || 7;
      return startOfDay(addDays(now, daysUntil));
    }
  }

  try {
    return parseISO(dateStr);
  } catch {
    return null;
  }
};

export {
  addDays,
  addWeeks,
  addMonths,
  addYears,
  isSameDay,
  isSameMonth,
  isToday,
  parseISO,
  startOfDay,
  endOfDay,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
};
