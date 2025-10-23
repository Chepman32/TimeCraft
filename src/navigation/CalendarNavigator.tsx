import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import MonthView from '../screens/calendar/MonthView';
import WeekView from '../screens/calendar/WeekView';
import DayView from '../screens/calendar/DayView';
import AgendaView from '../screens/calendar/AgendaView';
import YearView from '../screens/calendar/YearView';

export type CalendarStackParamList = {
  MonthView: undefined;
  WeekView: undefined;
  DayView: undefined;
  AgendaView: undefined;
  YearView: undefined;
};

const Stack = createStackNavigator<CalendarStackParamList>();

const CalendarNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="MonthView" component={MonthView} />
      <Stack.Screen name="WeekView" component={WeekView} />
      <Stack.Screen name="DayView" component={DayView} />
      <Stack.Screen name="AgendaView" component={AgendaView} />
      <Stack.Screen name="YearView" component={YearView} />
    </Stack.Navigator>
  );
};

export default CalendarNavigator;
