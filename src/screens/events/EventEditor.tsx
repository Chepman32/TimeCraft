import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppSelector';
import { addEvent, updateEvent } from '../../store/slices/calendarSlice';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { haptics } from '../../utils/haptics';
import { generateId } from '../../utils/uuid';
import { validateEventData } from '../../utils/validators';
import Database from '../../database';
import { Event } from '../../types';
import Icon from 'react-native-vector-icons/Ionicons';

interface EventEditorProps {
  eventId?: string;
  initialDate?: string;
  onClose: () => void;
}

const EventEditor: React.FC<EventEditorProps> = ({ eventId, initialDate, onClose }) => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const existingEvent = useAppSelector(state => eventId ? state.calendar.events[eventId] : null);
  const calendars = useAppSelector(state => Object.values(state.calendar.calendars));
  const defaultCalendarId = useAppSelector(state => state.ui.defaultCalendarId);

  const [title, setTitle] = useState(existingEvent?.title || '');
  const [description, setDescription] = useState(existingEvent?.description || '');
  const [startDate, setStartDate] = useState(existingEvent?.startDate || initialDate || new Date().toISOString());
  const [endDate, setEndDate] = useState(existingEvent?.endDate || new Date(Date.now() + 3600000).toISOString());
  const [isAllDay, setIsAllDay] = useState(existingEvent?.isAllDay || false);
  const [location, setLocation] = useState(existingEvent?.location || '');
  const [selectedCalendarId, setSelectedCalendarId] = useState(existingEvent?.calendarId || defaultCalendarId || calendars[0]?.id);
  const [url, setUrl] = useState(existingEvent?.url || '');
  const [notes, setNotes] = useState(existingEvent?.notes || '');
  const [errors, setErrors] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    const validation = validateEventData({ title, startDate, endDate });

    if (!validation.valid) {
      setErrors(validation.errors);
      haptics.error();
      return;
    }

    setSaving(true);
    haptics.light();

    try {
      const eventData: Event = {
        id: eventId || generateId(),
        title,
        description,
        startDate,
        endDate,
        isAllDay,
        location,
        calendarId: selectedCalendarId,
        url,
        notes,
        createdAt: existingEvent?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      if (eventId) {
        await Database.updateEvent(eventData);
        dispatch(updateEvent(eventData));
      } else {
        await Database.createEvent(eventData);
        dispatch(addEvent(eventData));
      }

      haptics.success();
      onClose();
    } catch (error) {
      console.error('Failed to save event:', error);
      setErrors(['Failed to save event. Please try again.']);
      haptics.error();
    } finally {
      setSaving(false);
    }
  };

  const selectedCalendar = calendars.find(c => c.id === selectedCalendarId);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background.primary }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onClose}>
          <Text style={[styles.cancelButton, { color: theme.colors.primary }]}>Cancel</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.colors.text.primary }]}>
          {eventId ? 'Edit Event' : 'New Event'}
        </Text>
        <TouchableOpacity onPress={handleSave} disabled={saving}>
          <Text style={[styles.saveButton, { color: theme.colors.primary, opacity: saving ? 0.5 : 1 }]}>
            Save
          </Text>
        </TouchableOpacity>
      </View>

      {errors.length > 0 && (
        <View style={[styles.errorContainer, { backgroundColor: theme.colors.error + '20' }]}>
          {errors.map((error, index) => (
            <Text key={index} style={[styles.errorText, { color: theme.colors.error }]}>
              • {error}
            </Text>
          ))}
        </View>
      )}

      <ScrollView style={styles.form}>
        <Input
          label="Title"
          value={title}
          onChangeText={setTitle}
          placeholder="Event title"
          containerStyle={styles.field}
        />

        <View style={[styles.row, styles.field]}>
          <Text style={[styles.label, { color: theme.colors.text.secondary }]}>All-day</Text>
          <Switch
            value={isAllDay}
            onValueChange={setIsAllDay}
            trackColor={{ false: theme.colors.fill.tertiary, true: theme.colors.primary }}
          />
        </View>

        <Input
          label="Start Date/Time"
          value={new Date(startDate).toLocaleString()}
          editable={false}
          containerStyle={styles.field}
        />

        <Input
          label="End Date/Time"
          value={new Date(endDate).toLocaleString()}
          editable={false}
          containerStyle={styles.field}
        />

        <TouchableOpacity style={[styles.calendarPicker, styles.field]}>
          <Text style={[styles.label, { color: theme.colors.text.secondary }]}>Calendar</Text>
          <View style={styles.calendarPickerValue}>
            <View style={[styles.colorDot, { backgroundColor: selectedCalendar?.color }]} />
            <Text style={[styles.calendarName, { color: theme.colors.text.primary }]}>
              {selectedCalendar?.name}
            </Text>
            <Icon name="chevron-forward" size={20} color={theme.colors.text.quaternary} />
          </View>
        </TouchableOpacity>

        <Input
          label="Location"
          value={location}
          onChangeText={setLocation}
          placeholder="Add location"
          containerStyle={styles.field}
        />

        <Input
          label="URL"
          value={url}
          onChangeText={setUrl}
          placeholder="https://"
          keyboardType="url"
          autoCapitalize="none"
          containerStyle={styles.field}
        />

        <Input
          label="Description"
          value={description}
          onChangeText={setDescription}
          placeholder="Add description"
          multiline
          numberOfLines={4}
          containerStyle={styles.field}
        />

        <Input
          label="Notes"
          value={notes}
          onChangeText={setNotes}
          placeholder="Add notes"
          multiline
          numberOfLines={4}
          containerStyle={styles.field}
        />
      </ScrollView>

      <View style={styles.bottomActions}>
        <Button title={eventId ? "Update Event" : "Create Event"} onPress={handleSave} loading={saving} fullWidth />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: '#E5E5EA' },
  cancelButton: { fontSize: 17 },
  headerTitle: { fontSize: 17, fontWeight: '600' },
  saveButton: { fontSize: 17, fontWeight: '600' },
  errorContainer: { padding: 12, marginHorizontal: 16, marginTop: 8, borderRadius: 8 },
  errorText: { fontSize: 14, marginBottom: 4 },
  form: { flex: 1, padding: 16 },
  field: { marginBottom: 20 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  label: { fontSize: 16, fontWeight: '500', marginBottom: 8 },
  calendarPicker: {},
  calendarPickerValue: { flexDirection: 'row', alignItems: 'center', padding: 12, backgroundColor: '#F2F2F7', borderRadius: 10 },
  colorDot: { width: 12, height: 12, borderRadius: 6, marginRight: 8 },
  calendarName: { flex: 1, fontSize: 16 },
  bottomActions: { padding: 16 },
});

export default EventEditor;
