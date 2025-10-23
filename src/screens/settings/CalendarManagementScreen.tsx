import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { useAppSelector } from '../../hooks/useAppSelector';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import Icon from 'react-native-vector-icons/Ionicons';

const CalendarManagementScreen: React.FC = () => {
  const theme = useTheme();
  const calendars = useAppSelector(state => Object.values(state.calendar.calendars));

  const renderCalendar = ({ item }: { item: any }) => (
    <Card style={styles.calendarCard}>
      <View style={styles.calendarContent}>
        <View style={[styles.colorIndicator, { backgroundColor: item.color }]} />
        <View style={styles.calendarInfo}>
          <Text style={[styles.calendarName, { color: theme.colors.text.primary }]}>
            {item.name}
          </Text>
          <Text style={[styles.eventCount, { color: theme.colors.text.tertiary }]}>
            0 events
          </Text>
        </View>
        <TouchableOpacity>
          <Icon
            name={item.isVisible ? 'eye' : 'eye-off'}
            size={24}
            color={theme.colors.text.secondary}
          />
        </TouchableOpacity>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background.primary }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text.primary }]}>Calendars</Text>
      </View>

      <FlatList
        data={calendars}
        renderItem={renderCalendar}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />

      <View style={styles.bottomActions}>
        <Button title="Add Calendar" onPress={() => {}} fullWidth />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 16 },
  title: { fontSize: 28, fontWeight: '700' },
  list: { padding: 16 },
  calendarCard: { marginBottom: 12 },
  calendarContent: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  colorIndicator: { width: 8, height: 40, borderRadius: 4 },
  calendarInfo: { flex: 1 },
  calendarName: { fontSize: 17, fontWeight: '600', marginBottom: 4 },
  eventCount: { fontSize: 14 },
  bottomActions: { padding: 16 },
});

export default CalendarManagementScreen;
