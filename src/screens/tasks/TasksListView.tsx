import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { useAppSelector, useAppDispatch } from '../../hooks/useAppSelector';
import { updateTask } from '../../store/slices/calendarSlice';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { haptics } from '../../utils/haptics';
import Icon from 'react-native-vector-icons/Ionicons';
import Database from '../../database';

const TasksListView: React.FC = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const tasks = useAppSelector(state => Object.values(state.calendar.tasks));
  const [filter, setFilter] = useState<'todo' | 'completed' | 'all'>('todo');

  const filteredTasks = tasks.filter(task => {
    if (filter === 'todo') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const handleToggleComplete = async (task: any) => {
    haptics.success();
    const updatedTask = {
      ...task,
      completed: !task.completed,
      completedAt: !task.completed ? new Date().toISOString() : undefined,
      updatedAt: new Date().toISOString(),
    };

    await Database.updateTask(updatedTask);
    dispatch(updateTask(updatedTask));
  };

  const renderTask = ({ item }: { item: any }) => (
    <Card style={styles.taskCard}>
      <View style={styles.taskContent}>
        <TouchableOpacity onPress={() => handleToggleComplete(item)}>
          <Icon
            name={item.completed ? 'checkbox' : 'square-outline'}
            size={24}
            color={item.completed ? theme.colors.success : theme.colors.text.tertiary}
          />
        </TouchableOpacity>

        <View style={styles.taskInfo}>
          <Text
            style={[
              styles.taskTitle,
              { color: theme.colors.text.primary },
              item.completed && { textDecorationLine: 'line-through', opacity: 0.5 },
            ]}
          >
            {item.title}
          </Text>
          {item.dueDate && (
            <Text style={[styles.taskDueDate, { color: theme.colors.text.tertiary }]}>
              Due: {new Date(item.dueDate).toLocaleDateString()}
            </Text>
          )}
        </View>

        {item.priority > 0 && (
          <Icon
            name="flag"
            size={20}
            color={
              item.priority === 3
                ? theme.colors.error
                : item.priority === 2
                ? theme.colors.warning
                : theme.colors.text.tertiary
            }
          />
        )}
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background.primary }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text.primary }]}>Tasks</Text>

        <View style={styles.filterContainer}>
          {['todo', 'completed', 'all'].map((f) => (
            <TouchableOpacity
              key={f}
              style={[
                styles.filterButton,
                {
                  backgroundColor: filter === f ? theme.colors.primary : 'transparent',
                },
              ]}
              onPress={() => setFilter(f as any)}
            >
              <Text
                style={[
                  styles.filterText,
                  {
                    color: filter === f ? theme.colors.text.inverse : theme.colors.text.secondary,
                  },
                ]}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <FlatList
        data={filteredTasks}
        renderItem={renderTask}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: theme.colors.text.secondary }]}>
              {filter === 'completed' ? 'No completed tasks' : 'No tasks yet'}
            </Text>
            <Button title="Add Task" onPress={() => {}} style={styles.addButton} />
          </View>
        }
      />

      <TouchableOpacity
        style={[styles.fab, { backgroundColor: theme.colors.primary, ...theme.shadows.lg }]}
        onPress={() => haptics.medium()}
      >
        <Icon name="add" size={28} color={theme.colors.text.inverse} />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 16 },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 16 },
  filterContainer: { flexDirection: 'row', gap: 8 },
  filterButton: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20 },
  filterText: { fontSize: 15, fontWeight: '600' },
  list: { padding: 16 },
  taskCard: { marginBottom: 12 },
  taskContent: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  taskInfo: { flex: 1 },
  taskTitle: { fontSize: 17, fontWeight: '600', marginBottom: 4 },
  taskDueDate: { fontSize: 14 },
  emptyContainer: { alignItems: 'center', marginTop: 100 },
  emptyText: { fontSize: 17, marginBottom: 24 },
  addButton: { marginTop: 16 },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default TasksListView;
