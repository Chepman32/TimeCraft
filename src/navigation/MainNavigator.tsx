import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import CalendarNavigator from './CalendarNavigator';
import TasksNavigator from './TasksNavigator';
import SearchNavigator from './SearchNavigator';
import SettingsNavigator from './SettingsNavigator';
import { Event, Task } from '../types';

export type MainStackParamList = {
  CalendarStack: undefined;
  TasksStack: undefined;
  SearchStack: undefined;
  SettingsStack: undefined;
  EventDetails: { eventId: string };
  EventEditor: { eventId?: string; initialDate?: string };
  TaskDetails: { taskId: string };
  TaskEditor: { taskId?: string };
};

const Stack = createStackNavigator<MainStackParamList>();

const MainNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        presentation: 'modal',
      }}
    >
      <Stack.Screen
        name="CalendarStack"
        component={CalendarNavigator}
        options={{ presentation: 'card' }}
      />
      <Stack.Screen name="TasksStack" component={TasksNavigator} />
      <Stack.Screen name="SearchStack" component={SearchNavigator} />
      <Stack.Screen name="SettingsStack" component={SettingsNavigator} />
    </Stack.Navigator>
  );
};

export default MainNavigator;
