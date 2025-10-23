import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { useTheme } from '../../hooks/useTheme';
import { useAppDispatch } from '../../hooks/useAppSelector';
import { addCalendar } from '../../store/slices/calendarSlice';
import { setFirstDayOfWeek, setTimeFormat } from '../../store/slices/uiSlice';
import { generateId } from '../../utils/uuid';
import Database from '../../database';
import { Calendar } from '../../types';

type SetupScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Onboarding'>;

const SetupScreen: React.FC = () => {
  const theme = useTheme();
  const navigation = useNavigation<SetupScreenNavigationProp>();
  const dispatch = useAppDispatch();

  const [calendarName, setCalendarName] = useState('');
  const [selectedColor, setSelectedColor] = useState(theme.colors.calendarColors[7]);
  const [selectedDayOfWeek, setSelectedDayOfWeek] = useState(0);
  const [selectedTimeFormat, setSelectedTimeFormat] = useState<'12h' | '24h'>('12h');

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const handleComplete = async () => {
    try {
      const finalCalendarName = calendarName.trim() || 'Personal';

      // Create default calendar
      const calendar: Calendar = {
        id: generateId(),
        name: finalCalendarName,
        color: selectedColor,
        isVisible: true,
        sortOrder: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      await Database.createCalendar(calendar);
      dispatch(addCalendar(calendar));

      // Save preferences
      dispatch(setFirstDayOfWeek(selectedDayOfWeek));
      dispatch(setTimeFormat(selectedTimeFormat));

      // Navigate to main app
      navigation.replace('Main');
    } catch (error) {
      console.error('Setup failed:', error);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background.primary }]}>
      <StatusBar barStyle={theme.isDark ? 'light-content' : 'dark-content'} />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: theme.colors.text.primary }]}>
          Let's set things up
        </Text>
        <Text style={[styles.subtitle, { color: theme.colors.text.secondary }]}>
          Customize your experience
        </Text>

        {/* Week Start Day */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
            Week starts on
          </Text>
          <View style={styles.weekDaysContainer}>
            {weekDays.map((day, index) => (
              <TouchableOpacity
                key={day}
                style={[
                  styles.dayButton,
                  {
                    backgroundColor:
                      selectedDayOfWeek === index ? theme.colors.primary : theme.colors.fill.tertiary,
                  },
                ]}
                onPress={() => setSelectedDayOfWeek(index)}
              >
                <Text
                  style={[
                    styles.dayText,
                    {
                      color: selectedDayOfWeek === index ? theme.colors.text.inverse : theme.colors.text.secondary,
                    },
                  ]}
                >
                  {day}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Time Format */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
            Time format
          </Text>
          <View style={styles.segmentedControl}>
            <TouchableOpacity
              style={[
                styles.segmentButton,
                styles.segmentButtonLeft,
                {
                  backgroundColor: selectedTimeFormat === '12h' ? theme.colors.primary : 'transparent',
                  borderColor: theme.colors.primary,
                },
              ]}
              onPress={() => setSelectedTimeFormat('12h')}
            >
              <Text
                style={[
                  styles.segmentText,
                  {
                    color: selectedTimeFormat === '12h' ? theme.colors.text.inverse : theme.colors.primary,
                  },
                ]}
              >
                12-hour
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.segmentButton,
                styles.segmentButtonRight,
                {
                  backgroundColor: selectedTimeFormat === '24h' ? theme.colors.primary : 'transparent',
                  borderColor: theme.colors.primary,
                },
              ]}
              onPress={() => setSelectedTimeFormat('24h')}
            >
              <Text
                style={[
                  styles.segmentText,
                  {
                    color: selectedTimeFormat === '24h' ? theme.colors.text.inverse : theme.colors.primary,
                  },
                ]}
              >
                24-hour
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* First Calendar */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
            Create your first calendar
          </Text>
          <Input
            value={calendarName}
            onChangeText={setCalendarName}
            placeholder="Personal, Work, Family..."
            maxLength={30}
          />
        </View>

        {/* Color Picker */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
            Choose a color
          </Text>
          <View style={styles.colorGrid}>
            {theme.colors.calendarColors.map((color, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.colorButton,
                  { backgroundColor: color },
                  selectedColor === color && styles.selectedColor,
                ]}
                onPress={() => setSelectedColor(color)}
              >
                {selectedColor === color && (
                  <Text style={styles.checkmark}>✓</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomActions}>
        <Button
          title="Start Using TimeCraft"
          onPress={handleComplete}
          size="large"
          fullWidth
          disabled={false}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 17,
    marginBottom: 32,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 12,
  },
  weekDaysContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayText: {
    fontSize: 15,
    fontWeight: '600',
  },
  segmentedControl: {
    flexDirection: 'row',
    borderRadius: 10,
    overflow: 'hidden',
  },
  segmentButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 2,
  },
  segmentButtonLeft: {
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    borderRightWidth: 1,
  },
  segmentButtonRight: {
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    borderLeftWidth: 1,
  },
  segmentText: {
    fontSize: 16,
    fontWeight: '600',
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  colorButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedColor: {
    transform: [{ scale: 1.15 }],
  },
  checkmark: {
    color: 'white',
    fontSize: 24,
    fontWeight: '700',
  },
  bottomActions: {
    padding: 24,
  },
});

export default SetupScreen;
