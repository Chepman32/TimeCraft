import React, { useState, useMemo, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { format, addDays, isSameDay, parseISO, startOfDay } from 'date-fns';
import { useTheme } from '../../hooks/useTheme';
import { useAppSelector } from '../../hooks/useAppSelector';
import { getHoursOfDay } from '../../utils/dateUtils';
import { haptics } from '../../utils/haptics';
import Icon from 'react-native-vector-icons/Ionicons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const HOUR_HEIGHT = 100;
const TIME_COLUMN_WIDTH = 70;

const DayView: React.FC = () => {
  const theme = useTheme();
  const scrollViewRef = useRef<ScrollView>(null);
  const [currentDay, setCurrentDay] = useState(new Date());
  const events = useAppSelector(state => Object.values(state.calendar.events));
  const timeFormat = useAppSelector(state => state.ui.timeFormat);

  const hours = useMemo(() => getHoursOfDay(), []);
  const dayEvents = useMemo(() => {
    return events.filter(event => isSameDay(parseISO(event.startDate), currentDay));
  }, [events, currentDay]);

  const handlePrevDay = () => {
    haptics.light();
    setCurrentDay(prev => addDays(prev, -1));
  };

  const handleNextDay = () => {
    haptics.light();
    setCurrentDay(prev => addDays(prev, 1));
  };

  const handleToday = () => {
    haptics.light();
    setCurrentDay(new Date());
    const currentHour = new Date().getHours();
    scrollViewRef.current?.scrollTo({ y: currentHour * HOUR_HEIGHT - 150, animated: true });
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
    const height = Math.max(duration * (HOUR_HEIGHT / 60), 40);

    return { top, height };
  };

  const renderCurrentTimeIndicator = () => {
    if (!isSameDay(currentDay, new Date())) return null;

    const now = new Date();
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
          <TouchableOpacity onPress={handlePrevDay}>
            <Icon name="chevron-back" size={24} color={theme.colors.text.secondary} />
          </TouchableOpacity>
          <View style={styles.headerTitle}>
            <Text style={[styles.dayTitle, { color: theme.colors.text.primary }]}>
              {format(currentDay, 'EEEE, MMMM d')}
            </Text>
            <Text style={[styles.yearTitle, { color: theme.colors.text.tertiary }]}>
              {format(currentDay, 'yyyy')}
            </Text>
          </View>
          <TouchableOpacity onPress={handleNextDay}>
            <Icon name="chevron-forward" size={24} color={theme.colors.text.secondary} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.viewModeButton}>
          <Icon name="grid" size={24} color={theme.colors.primary} />
        </TouchableOpacity>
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

          <View style={styles.eventsContainer}>
            {hours.map((hour) => (
              <View key={hour} style={[styles.hourGridLine, { height: HOUR_HEIGHT, borderBottomColor: theme.colors.separator.transparent }]} />
            ))}
            {renderCurrentTimeIndicator()}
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
                    },
                  ]}
                >
                  <Text style={[styles.eventTime, { color: theme.colors.text.inverse }]}>
                    {format(parseISO(event.startDate), timeFormat === '12h' ? 'h:mm a' : 'HH:mm')} - {format(parseISO(event.endDate), timeFormat === '12h' ? 'h:mm a' : 'HH:mm')}
                  </Text>
                  <Text style={[styles.eventTitle, { color: theme.colors.text.inverse }]} numberOfLines={3}>
                    {event.title}
                  </Text>
                  {event.location && (
                    <Text style={[styles.eventLocation, { color: theme.colors.text.inverse }]} numberOfLines={1}>
                      📍 {event.location}
                    </Text>
                  )}
                </View>
              );
            })}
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
  headerTitle: { alignItems: 'center' },
  dayTitle: { fontSize: 20, fontWeight: '700' },
  yearTitle: { fontSize: 15 },
  viewModeButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  timeline: { flex: 1 },
  timelineContent: { flexDirection: 'row', position: 'relative' },
  timeColumn: { paddingTop: 50 },
  hourRow: { justifyContent: 'flex-start', alignItems: 'flex-end', paddingRight: 12 },
  hourLabel: { fontSize: 13 },
  eventsContainer: { flex: 1, position: 'relative', paddingTop: 50, paddingHorizontal: 8 },
  hourGridLine: { width: '100%', borderBottomWidth: 1, position: 'absolute' },
  eventBlock: { position: 'absolute', left: 8, right: 8, borderRadius: 8, padding: 8, borderLeftWidth: 4, borderLeftColor: 'rgba(255,255,255,0.5)' },
  eventTime: { fontSize: 11, fontWeight: '600', marginBottom: 4 },
  eventTitle: { fontSize: 15, fontWeight: '700', marginBottom: 4 },
  eventLocation: { fontSize: 12 },
  currentTimeIndicator: { position: 'absolute', left: 0, right: 0, flexDirection: 'row', alignItems: 'center', zIndex: 10 },
  currentTimeDot: { width: 14, height: 14, borderRadius: 7 },
  currentTimeLine: { flex: 1, height: 2 },
  fab: { position: 'absolute', right: 16, bottom: 24, width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center' },
});

export default DayView;
