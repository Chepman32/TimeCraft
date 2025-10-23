import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { useAppSelector } from '../../hooks/useAppSelector';
import { Card } from '../../components/common/Card';
import { format, parseISO } from 'date-fns';

const AgendaView: React.FC = () => {
  const theme = useTheme();
  const events = useAppSelector(state => Object.values(state.calendar.events));

  const sortedEvents = [...events].sort((a, b) =>
    new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  );

  const renderEventCard = ({ item }: { item: any }) => (
    <Card style={styles.eventCard}>
      <Text style={[styles.eventTime, { color: theme.colors.text.secondary }]}>
        {format(parseISO(item.startDate), 'h:mm a')}
      </Text>
      <Text style={[styles.eventTitle, { color: theme.colors.text.primary }]}>
        {item.title}
      </Text>
      {item.location && (
        <Text style={[styles.eventLocation, { color: theme.colors.text.tertiary }]}>
          {item.location}
        </Text>
      )}
    </Card>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background.primary }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text.primary }]}>Agenda</Text>
      </View>
      <FlatList
        data={sortedEvents}
        renderItem={renderEventCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={[styles.emptyText, { color: theme.colors.text.secondary }]}>
            No upcoming events
          </Text>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 16 },
  title: { fontSize: 28, fontWeight: '700' },
  list: { padding: 16 },
  eventCard: { marginBottom: 12 },
  eventTime: { fontSize: 15, marginBottom: 4 },
  eventTitle: { fontSize: 17, fontWeight: '600', marginBottom: 4 },
  eventLocation: { fontSize: 15 },
  emptyText: { fontSize: 17, textAlign: 'center', marginTop: 100 },
});

export default AgendaView;
