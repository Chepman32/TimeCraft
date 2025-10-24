import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { format, addYears, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isSameMonth, isToday } from 'date-fns';
import { useTheme } from '../../hooks/useTheme';
import { useAppSelector } from '../../hooks/useAppSelector';
import { haptics } from '../../utils/haptics';
import Icon from 'react-native-vector-icons/Ionicons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const MONTH_SIZE = (SCREEN_WIDTH - 48) / 3;

const YearView: React.FC = () => {
  const theme = useTheme();
  const [currentYear, setCurrentYear] = useState(new Date());
  const events = useAppSelector(state => Object.values(state.calendar.events));

  const months = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => new Date(currentYear.getFullYear(), i, 1));
  }, [currentYear]);

  const handlePrevYear = () => {
    haptics.light();
    setCurrentYear(prev => addYears(prev, -1));
  };

  const handleNextYear = () => {
    haptics.light();
    setCurrentYear(prev => addYears(prev, 1));
  };

  const handleToday = () => {
    haptics.light();
    setCurrentYear(new Date());
  };

  const getMonthDays = (month: Date) => {
    const start = startOfMonth(month);
    const end = endOfMonth(month);
    const days = eachDayOfInterval({ start, end });

    const firstDayOfWeek = start.getDay();
    const prefixDays = Array(firstDayOfWeek).fill(null);

    return [...prefixDays, ...days];
  };

  const hasEvents = (day: Date) => {
    return events.some(event => isSameDay(new Date(event.startDate), day));
  };

  const renderMiniMonth = (month: Date, index: number) => {
    const monthDays = getMonthDays(month);
    const isCurrentMonth = isSameMonth(month, new Date());

    return (
      <View key={index} style={[styles.monthBlock, { width: MONTH_SIZE, backgroundColor: theme.colors.background.elevated, ...theme.shadows.sm }]}>
        <View style={[styles.monthHeader, { backgroundColor: theme.colors.fill.tertiary }]}>
          <Text style={[styles.monthName, { color: theme.colors.text.primary, fontWeight: isCurrentMonth ? '700' : '600' }]}>
            {format(month, 'MMM')}
          </Text>
        </View>

        <View style={styles.weekdayRow}>
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, idx) => (
            <Text key={idx} style={[styles.weekdayLabel, { color: theme.colors.text.tertiary }]}>
              {day}
            </Text>
          ))}
        </View>

        <View style={styles.daysGrid}>
          {monthDays.map((day, idx) => {
            if (!day) {
              return <View key={`empty-${idx}`} style={styles.dayCell} />;
            }

            const dayIsToday = isToday(day);
            const dayHasEvents = hasEvents(day);

            return (
              <TouchableOpacity key={idx} style={styles.dayCell} onPress={() => haptics.light()}>
                <View style={[styles.dayNumber, dayIsToday && { backgroundColor: theme.colors.primary, borderRadius: 10 }]}>
                  <Text style={[styles.dayText, { color: dayIsToday ? theme.colors.text.inverse : theme.colors.text.primary, fontSize: 10 }]}>
                    {format(day, 'd')}
                  </Text>
                </View>
                {dayHasEvents && (
                  <View style={[styles.eventDot, { backgroundColor: theme.colors.primary }]} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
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
          <TouchableOpacity onPress={handlePrevYear}>
            <Icon name="chevron-back" size={24} color={theme.colors.text.secondary} />
          </TouchableOpacity>
          <Text style={[styles.yearTitle, { color: theme.colors.text.primary }]}>
            {format(currentYear, 'yyyy')}
          </Text>
          <TouchableOpacity onPress={handleNextYear}>
            <Icon name="chevron-forward" size={24} color={theme.colors.text.secondary} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.viewModeButton}>
          <Icon name="grid" size={24} color={theme.colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.monthsGrid}>
        {months.map((month, index) => renderMiniMonth(month, index))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  todayButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerCenter: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  yearTitle: { fontSize: 28, fontWeight: '700', minWidth: 100, textAlign: 'center' },
  viewModeButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  content: { flex: 1 },
  monthsGrid: { flexDirection: 'row', flexWrap: 'wrap', padding: 12, gap: 12 },
  monthBlock: { borderRadius: 14, overflow: 'hidden', marginBottom: 8 },
  monthHeader: { padding: 8, alignItems: 'center' },
  monthName: { fontSize: 13 },
  weekdayRow: { flexDirection: 'row', paddingHorizontal: 4, paddingVertical: 4 },
  weekdayLabel: { flex: 1, fontSize: 9, textAlign: 'center' },
  daysGrid: { flexDirection: 'row', flexWrap: 'wrap', padding: 4 },
  dayCell: { width: '14.28%', aspectRatio: 1, alignItems: 'center', justifyContent: 'center' },
  dayNumber: { width: 20, height: 20, justifyContent: 'center', alignItems: 'center' },
  dayText: { fontWeight: '500' },
  eventDot: { width: 3, height: 3, borderRadius: 1.5, marginTop: 1 },
});

export default YearView;
