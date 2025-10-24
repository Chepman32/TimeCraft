import React, { useState, useMemo, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { format, addWeeks, isSameDay, parseISO } from 'date-fns';
import { useTheme } from '../../hooks/useTheme';
import { useAppSelector } from '../../hooks/useAppSelector';
import { getWeekDays, getHoursOfDay } from '../../utils/dateUtils';
import { haptics } from '../../utils/haptics';
import Icon from 'react-native-vector-icons/Ionicons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const DAY_COLUMN_WIDTH = (SCREEN_WIDTH - 60) / 7;
const HOUR_HEIGHT = 80;
const TIME_COLUMN_WIDTH = 60;

const WeekView: React.FC = () => {
  const theme = useTheme();
  const scrollViewRef = useRef<ScrollView>(null);
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const events = useAppSelector(state => Object.values(state.calendar.events));
  const firstDayOfWeek = useAppSelector(state => state.ui.firstDayOfWeek);
  const timeFormat = useAppSelector(state => state.ui.timeFormat);

  const weekDays = useMemo(() => {
    return getWeekDays(currentWeek, firstDayOfWeek);
  }, [currentWeek, firstDayOfWeek]);

  const hours = useMemo(() => getHoursOfDay(), []);

  const handlePrevWeek = () => {
    haptics.light();
    setCurrentWeek(prev => addWeeks(prev, -1));
  };

  const handleNextWeek = () => {
    haptics.light();
    setCurrentWeek(prev => addWeeks(prev, 1));
  };

  const handleToday = () => {
    haptics.light();
    setCurrentWeek(new Date());
    const currentHour = new Date().getHours();
    scrollViewRef.current?.scrollTo({ y: currentHour * HOUR_HEIGHT - 100, animated: true });
  };

  const getEventsForDay = (day: Date) => {
    return events.filter(event => {
      const eventDate = parseISO(event.startDate);
      return isSameDay(eventDate, day);
    });
  };

  const getEventPosition = (event: any) => {
    const startDate = parseISO(event.startDate);
    const endDate = parseISO(event.endDate);
    const startHour = startDate.getHours();
    const startMinute = startDate.getMinutes();
    const endHour = endDate.getHours();
    const endMinute = endDate.getMinutes();

    const top = (startHour * 60 + startMinute) * (HOUR_HEIGHT / 60);
    const duration = (endHour * 60 + endMinute) - (startHour * 60 + startMinute);
    const height = Math.max(duration * (HOUR_HEIGHT / 60), 30);

    return { top, height };
  };

  const renderDayColumn = (day: Date, index: number) => {
    const dayEvents = getEventsForDay(day);
    const isToday = isSameDay(day, new Date());

    return (
      <View
        key={index}
        style={[
          styles.dayColumn,
          { width: DAY_COLUMN_WIDTH },
          isToday && { backgroundColor: theme.colors.fill.quaternary },
        ]}
      >
        {dayEvents.map((event) => {
          const { top, height } = getEventPosition(event);
          return (
            <View
              key={event.id}
              style={[
                styles.eventBlock,
                {
                  top,
                  height,
                  backgroundColor: event.color || theme.colors.primary,
                  left: 4,
                  right: 4,
                },
              ]}
            >
              <Text style={[styles.eventTitle, { color: theme.colors.text.inverse }]} numberOfLines={2}>
                {event.title}
              </Text>
              <Text style={[styles.eventTime, { color: theme.colors.text.inverse }]}>
                {format(parseISO(event.startDate), timeFormat === '12h' ? 'h:mm a' : 'HH:mm')}
              </Text>
            </View>
          );
        })}
      </View>
    );
  };

  const renderCurrentTimeIndicator = () => {
    const now = new Date();
    const isCurrentWeek = weekDays.some(day => isSameDay(day, now));
    if (!isCurrentWeek) return null;

    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const top = (currentHour * 60 + currentMinute) * (HOUR_HEIGHT / 60);

    return (
      <View style={[styles.currentTimeIndicator, { top }]}>
        <View style={[styles.currentTimeDot, { backgroundColor: theme.colors.error }]} />
        <View style={[styles.currentTimeLine, { backgroundColor: theme.colors.error }]} />
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background.primary }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleToday} style={styles.todayButton}>
          <Icon name="today" size={24} color={theme.colors.primary} />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <TouchableOpacity onPress={handlePrevWeek}>
            <Icon name="chevron-back" size={24} color={theme.colors.text.secondary} />
          </TouchableOpacity>
          <Text style={[styles.weekTitle, { color: theme.colors.text.primary }]}>
            {format(weekDays[0], 'MMM d')} - {format(weekDays[6], 'MMM d, yyyy')}
          </Text>
          <TouchableOpacity onPress={handleNextWeek}>
            <Icon name="chevron-forward" size={24} color={theme.colors.text.secondary} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.viewModeButton}>
          <Icon name="grid" size={24} color={theme.colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.dayHeaders}>
        <View style={{ width: TIME_COLUMN_WIDTH }} />
        {weekDays.map((day, index) => {
          const isToday = isSameDay(day, new Date());
          return (
            <View key={index} style={[styles.dayHeader, { width: DAY_COLUMN_WIDTH }]}>
              <Text style={[styles.dayHeaderWeekday, { color: isToday ? theme.colors.primary : theme.colors.text.secondary }]}>
                {format(day, 'EEE')}
              </Text>
              <View style={[styles.dayHeaderDate, isToday && { backgroundColor: theme.colors.primary, borderRadius: 16 }]}>
                <Text style={[styles.dayHeaderDateText, { color: isToday ? theme.colors.text.inverse : theme.colors.text.primary, fontWeight: isToday ? '700' : '400' }]}>
                  {format(day, 'd')}
                </Text>
              </View>
            </View>
          );
        })}
      </View>

      <ScrollView ref={scrollViewRef} style={styles.timeline} showsVerticalScrollIndicator={false}>
        <View style={styles.timelineContent}>
          <View style={[styles.timeColumn, { width: TIME_COLUMN_WIDTH }]}>
            {hours.map((hour) => (
              <View key={hour} style={[styles.hourRow, { height: HOUR_HEIGHT }]}>
                <Text style={[styles.hourLabel, { color: theme.colors.text.tertiary }]}>
                  {format(new Date().setHours(hour, 0, 0, 0), timeFormat === '12h' ? 'h a' : 'HH:00')}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.daysContainer}>
            {hours.map((hour) => (
              <View key={hour} style={[styles.hourGridLine, { height: HOUR_HEIGHT, borderBottomColor: theme.colors.separator.transparent }]} />
            ))}
            {weekDays.map((_, index) => (
              <View key={index} style={[styles.daySeparator, { left: TIME_COLUMN_WIDTH + index * DAY_COLUMN_WIDTH, borderRightColor: theme.colors.separator.transparent }]} />
            ))}
            {renderCurrentTimeIndicator()}
            {weekDays.map((day, index) => (
              <View key={index} style={[styles.dayColumnContainer, { left: TIME_COLUMN_WIDTH + index * DAY_COLUMN_WIDTH }]}>
                {renderDayColumn(day, index)}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity style={[styles.fab, { backgroundColor: theme.colors.primary, ...theme.shadows.lg }]} onPress={() => haptics.medium()}>
        <Icon name="add" size={28} color={theme.colors.text.inverse} />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  todayButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerCenter: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  weekTitle: { fontSize: 17, fontWeight: '600', minWidth: 200, textAlign: 'center' },
  viewModeButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  dayHeaders: { flexDirection: 'row', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#E5E5EA' },
  dayHeader: { alignItems: 'center' },
  dayHeaderWeekday: { fontSize: 12, fontWeight: '600', marginBottom: 4 },
  dayHeaderDate: { width: 32, height: 32, justifyContent: 'center', alignItems: 'center' },
  dayHeaderDateText: { fontSize: 16 },
  timeline: { flex: 1 },
  timelineContent: { flexDirection: 'row', position: 'relative' },
  timeColumn: { paddingTop: 40 },
  hourRow: { justifyContent: 'flex-start', alignItems: 'flex-end', paddingRight: 8 },
  hourLabel: { fontSize: 11 },
  daysContainer: { flex: 1, position: 'relative' },
  hourGridLine: { width: '100%', borderBottomWidth: 1, position: 'absolute' },
  daySeparator: { position: 'absolute', top: 0, bottom: 0, borderRightWidth: 1 },
  dayColumnContainer: { position: 'absolute', top: 40, bottom: 0 },
  dayColumn: { height: 24 * HOUR_HEIGHT, position: 'relative' },
  eventBlock: { position: 'absolute', borderRadius: 6, padding: 4, borderLeftWidth: 4, borderLeftColor: 'rgba(255,255,255,0.5)' },
  eventTitle: { fontSize: 12, fontWeight: '600', marginBottom: 2 },
  eventTime: { fontSize: 10 },
  currentTimeIndicator: { position: 'absolute', left: TIME_COLUMN_WIDTH, right: 0, flexDirection: 'row', alignItems: 'center', zIndex: 10 },
  currentTimeDot: { width: 12, height: 12, borderRadius: 6 },
  currentTimeLine: { flex: 1, height: 2 },
  fab: { position: 'absolute', right: 16, bottom: 24, width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center' },
});

export default WeekView;
