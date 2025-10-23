import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { format, isSameMonth, isToday as checkIsToday } from 'date-fns';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../hooks/useTheme';
import { useAppSelector, useAppDispatch } from '../../hooks/useAppSelector';
import { setSelectedDate, setViewMode } from '../../store/slices/calendarSlice';
import { getMonthDays, addMonths, parseISO } from '../../utils/dateUtils';
import { haptics } from '../../utils/haptics';
import Icon from 'react-native-vector-icons/Ionicons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const DAY_SIZE = (SCREEN_WIDTH - 48) / 7;

const MonthView: React.FC = () => {
  const theme = useTheme();
  const navigation = useNavigation();
  const dispatch = useAppDispatch();

  const selectedDate = useAppSelector(state => state.calendar.selectedDate);
  const events = useAppSelector(state => state.calendar.events);
  const firstDayOfWeek = useAppSelector(state => state.ui.firstDayOfWeek);

  const [currentMonth, setCurrentMonth] = useState(new Date(selectedDate));

  const monthDays = useMemo(() => {
    return getMonthDays(currentMonth, firstDayOfWeek);
  }, [currentMonth, firstDayOfWeek]);

  const weekDayNames = useMemo(() => {
    const names = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    return [...names.slice(firstDayOfWeek), ...names.slice(0, firstDayOfWeek)];
  }, [firstDayOfWeek]);

  const handlePrevMonth = () => {
    haptics.light();
    setCurrentMonth(prev => addMonths(prev, -1));
  };

  const handleNextMonth = () => {
    haptics.light();
    setCurrentMonth(prev => addMonths(prev, 1));
  };

  const handleToday = () => {
    haptics.light();
    const today = new Date();
    setCurrentMonth(today);
    dispatch(setSelectedDate(today.toISOString()));
  };

  const handleDatePress = (date: Date) => {
    haptics.light();
    dispatch(setSelectedDate(date.toISOString()));
  };

  const handleViewModePress = () => {
    // Show view mode selector
    haptics.light();
  };

  const getEventsForDate = (date: Date) => {
    return Object.values(events).filter(event => {
      const eventDate = parseISO(event.startDate);
      return format(eventDate, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd');
    });
  };

  const renderDay = (date: Date, index: number) => {
    const isCurrentMonth = isSameMonth(date, currentMonth);
    const isToday = checkIsToday(date);
    const isSelected = format(date, 'yyyy-MM-dd') === format(parseISO(selectedDate), 'yyyy-MM-dd');
    const dayEvents = getEventsForDate(date);

    return (
      <TouchableOpacity
        key={index}
        style={[
          styles.dayCell,
          { width: DAY_SIZE, height: DAY_SIZE },
          isSelected && { backgroundColor: theme.colors.fill.tertiary },
        ]}
        onPress={() => handleDatePress(date)}
        activeOpacity={0.7}
      >
        <View
          style={[
            styles.dateNumber,
            isToday && { backgroundColor: theme.colors.primary, borderRadius: 16 },
          ]}
        >
          <Text
            style={[
              styles.dateText,
              {
                color: isToday
                  ? theme.colors.text.inverse
                  : isCurrentMonth
                  ? theme.colors.text.primary
                  : theme.colors.text.quaternary,
              },
              isToday && { fontWeight: '700' },
            ]}
          >
            {format(date, 'd')}
          </Text>
        </View>

        {/* Event indicators */}
        {dayEvents.length > 0 && (
          <View style={styles.eventIndicators}>
            {dayEvents.slice(0, 3).map((event, idx) => (
              <View
                key={idx}
                style={[
                  styles.eventDot,
                  {
                    backgroundColor:
                      event.color || theme.colors.calendarColors[parseInt(event.calendarId) % theme.colors.calendarColors.length],
                  },
                ]}
              />
            ))}
            {dayEvents.length > 3 && (
              <Text style={[styles.moreEvents, { color: theme.colors.text.tertiary }]}>
                +{dayEvents.length - 3}
              </Text>
            )}
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background.primary }]}>
      <StatusBar barStyle={theme.isDark ? 'light-content' : 'dark-content'} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleToday} style={styles.todayButton}>
          <Icon name="today" size={24} color={theme.colors.primary} />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <TouchableOpacity onPress={handlePrevMonth}>
            <Icon name="chevron-back" size={24} color={theme.colors.text.secondary} />
          </TouchableOpacity>

          <Text style={[styles.monthTitle, { color: theme.colors.text.primary }]}>
            {format(currentMonth, 'MMMM yyyy')}
          </Text>

          <TouchableOpacity onPress={handleNextMonth}>
            <Icon name="chevron-forward" size={24} color={theme.colors.text.secondary} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={handleViewModePress} style={styles.viewModeButton}>
          <Icon name="grid" size={24} color={theme.colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Weekday headers */}
      <View style={styles.weekdayHeader}>
        {weekDayNames.map((day, index) => (
          <View key={index} style={[styles.weekdayCell, { width: DAY_SIZE }]}>
            <Text style={[styles.weekdayText, { color: theme.colors.text.tertiary }]}>
              {day}
            </Text>
          </View>
        ))}
      </View>

      {/* Calendar grid */}
      <ScrollView style={styles.calendarContainer}>
        <View style={styles.calendarGrid}>
          {monthDays.map((date, index) => renderDay(date, index))}
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={[styles.fab, { backgroundColor: theme.colors.primary, ...theme.shadows.lg }]}
        onPress={() => {
          haptics.medium();
          // Navigate to event creator
        }}
      >
        <Icon name="add" size={28} color={theme.colors.text.inverse} />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  todayButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  monthTitle: {
    fontSize: 20,
    fontWeight: '700',
    minWidth: 160,
    textAlign: 'center',
  },
  viewModeButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  weekdayHeader: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingVertical: 8,
  },
  weekdayCell: {
    alignItems: 'center',
  },
  weekdayText: {
    fontSize: 12,
    fontWeight: '600',
  },
  calendarContainer: {
    flex: 1,
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 24,
  },
  dayCell: {
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: 4,
  },
  dateNumber: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  dateText: {
    fontSize: 16,
  },
  eventIndicators: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  eventDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  moreEvents: {
    fontSize: 10,
    marginLeft: 2,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default MonthView;
