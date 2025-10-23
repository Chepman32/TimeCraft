import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import SettingsScreen from '../screens/settings/SettingsScreen';
import CalendarManagementScreen from '../screens/settings/CalendarManagementScreen';

export type SettingsStackParamList = {
  Settings: undefined;
  CalendarManagement: undefined;
};

const Stack = createStackNavigator<SettingsStackParamList>();

const SettingsNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="CalendarManagement" component={CalendarManagementScreen} />
    </Stack.Navigator>
  );
};

export default SettingsNavigator;
