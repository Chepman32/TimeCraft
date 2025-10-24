import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { format, parseISO } from 'date-fns';
import { useTheme } from '../../hooks/useTheme';
import { useAppSelector, useAppDispatch } from '../../hooks/useAppSelector';
import { deleteEvent } from '../../store/slices/calendarSlice';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { haptics } from '../../utils/haptics';
import Database from '../../database';
import Icon from 'react-native-vector-icons/Ionicons';

interface EventDetailsProps {
  eventId: string;
  onClose: () => void;
  onEdit: () => void;
}

const EventDetails: React.FC<EventDetailsProps> = ({ eventId, onClose, onEdit }) => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const event = useAppSelector(state => state.calendar.events[eventId]);
  const calendar = useAppSelector(state => event ? state.calendar.calendars[event.calendarId] : null);
  const timeFormat = useAppSelector(state => state.ui.timeFormat);

  if (!event) {
    return null;
  }

  const handleDelete = () => {
    Alert.alert(
      'Delete Event',
      'Are you sure you want to delete this event?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            haptics.heavy();
            await Database.deleteEvent(eventId);
            dispatch(deleteEvent(eventId));
            onClose();
          },
        },
      ]
    );
  };

  const handleShare = () => {
    haptics.light();
    // Implement share functionality
  };

  const handleDuplicate = () => {
    haptics.light();
    // Implement duplicate functionality
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background.primary }]}>
      <View style={[styles.colorBanner, { backgroundColor: event.color || calendar?.color || theme.colors.primary }]} />

      <View style={styles.header}>
        <TouchableOpacity onPress={onClose}>
          <Icon name="close" size={28} color={theme.colors.text.primary} />
        </TouchableOpacity>
        <TouchableOpacity onPress={onEdit}>
          <Icon name="pencil" size={24} color={theme.colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <Text style={[styles.title, { color: theme.colors.text.primary }]}>
          {event.title}
        </Text>

        <View style={styles.metadata}>
          <View style={styles.metadataItem}>
            <View style={[styles.colorDot, { backgroundColor: calendar?.color }]} />
            <Text style={[styles.metadataText, { color: theme.colors.text.secondary }]}>
              {calendar?.name}
            </Text>
          </View>
        </View>

        {/* Time Section */}
        <Card style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="time" size={24} color={theme.colors.primary} />
            <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
              Time
            </Text>
          </View>
          <View style={styles.sectionContent}>
            <Text style={[styles.dateText, { color: theme.colors.text.primary }]}>
              {format(parseISO(event.startDate), 'EEEE, MMMM d, yyyy')}
            </Text>
            {event.isAllDay ? (
              <Text style={[styles.timeText, { color: theme.colors.text.secondary }]}>
                All Day
              </Text>
            ) : (
              <Text style={[styles.timeText, { color: theme.colors.text.secondary }]}>
                {format(parseISO(event.startDate), timeFormat === '12h' ? 'h:mm a' : 'HH:mm')} -{' '}
                {format(parseISO(event.endDate), timeFormat === '12h' ? 'h:mm a' : 'HH:mm')}
              </Text>
            )}
          </View>
        </Card>

        {/* Location Section */}
        {event.location && (
          <Card style={styles.section}>
            <View style={styles.sectionHeader}>
              <Icon name="location" size={24} color={theme.colors.primary} />
              <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
                Location
              </Text>
            </View>
            <View style={styles.sectionContent}>
              <Text style={[styles.locationText, { color: theme.colors.text.primary }]}>
                {event.location}
              </Text>
              <Button
                title="Get Directions"
                variant="outline"
                size="small"
                onPress={() => haptics.light()}
                style={styles.directionsButton}
              />
            </View>
          </Card>
        )}

        {/* Description Section */}
        {event.description && (
          <Card style={styles.section}>
            <View style={styles.sectionHeader}>
              <Icon name="document-text" size={24} color={theme.colors.primary} />
              <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
                Description
              </Text>
            </View>
            <View style={styles.sectionContent}>
              <Text style={[styles.descriptionText, { color: theme.colors.text.secondary }]}>
                {event.description}
              </Text>
            </View>
          </Card>
        )}

        {/* URL Section */}
        {event.url && (
          <Card style={styles.section}>
            <View style={styles.sectionHeader}>
              <Icon name="link" size={24} color={theme.colors.primary} />
              <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
                URL
              </Text>
            </View>
            <View style={styles.sectionContent}>
              <Text style={[styles.urlText, { color: theme.colors.primary }]}>
                {event.url}
              </Text>
            </View>
          </Card>
        )}

        {/* Notes Section */}
        {event.notes && (
          <Card style={styles.section}>
            <View style={styles.sectionHeader}>
              <Icon name="create" size={24} color={theme.colors.primary} />
              <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
                Notes
              </Text>
            </View>
            <View style={styles.sectionContent}>
              <Text style={[styles.notesText, { color: theme.colors.text.secondary }]}>
                {event.notes}
              </Text>
            </View>
          </Card>
        )}
      </ScrollView>

      <View style={[styles.bottomActions, { backgroundColor: theme.colors.background.elevated }]}>
        <TouchableOpacity style={styles.actionButton} onPress={onEdit}>
          <Icon name="pencil" size={24} color={theme.colors.primary} />
          <Text style={[styles.actionButtonText, { color: theme.colors.text.primary }]}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={handleDuplicate}>
          <Icon name="copy" size={24} color={theme.colors.primary} />
          <Text style={[styles.actionButtonText, { color: theme.colors.text.primary }]}>Duplicate</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
          <Icon name="share-social" size={24} color={theme.colors.primary} />
          <Text style={[styles.actionButtonText, { color: theme.colors.text.primary }]}>Share</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={handleDelete}>
          <Icon name="trash" size={24} color={theme.colors.error} />
          <Text style={[styles.actionButtonText, { color: theme.colors.error }]}>Delete</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  colorBanner: { height: 8 },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 16 },
  content: { flex: 1, padding: 16 },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 12 },
  metadata: { marginBottom: 24 },
  metadataItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  colorDot: { width: 12, height: 12, borderRadius: 6, marginRight: 8 },
  metadataText: { fontSize: 16 },
  section: { marginBottom: 16 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 17, fontWeight: '600', marginLeft: 12 },
  sectionContent: {},
  dateText: { fontSize: 17, marginBottom: 4 },
  timeText: { fontSize: 15 },
  locationText: { fontSize: 17, marginBottom: 12 },
  directionsButton: { marginTop: 8 },
  descriptionText: { fontSize: 16, lineHeight: 24 },
  urlText: { fontSize: 16 },
  notesText: { fontSize: 16, lineHeight: 24 },
  bottomActions: { flexDirection: 'row', padding: 16, borderTopWidth: 1, borderTopColor: '#E5E5EA' },
  actionButton: { flex: 1, alignItems: 'center', padding: 12 },
  actionButtonText: { fontSize: 12, marginTop: 4 },
});

export default EventDetails;
