import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import TasksListView from '../screens/tasks/TasksListView';

export type TasksStackParamList = {
  TasksList: undefined;
};

const Stack = createStackNavigator<TasksStackParamList>();

const TasksNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="TasksList" component={TasksListView} />
    </Stack.Navigator>
  );
};

export default TasksNavigator;
