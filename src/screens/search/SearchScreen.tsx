import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { useAppSelector } from '../../hooks/useAppSelector';
import { Input } from '../../components/common/Input';
import { Card } from '../../components/common/Card';

const SearchScreen: React.FC = () => {
  const theme = useTheme();
  const [query, setQuery] = useState('');
  const events = useAppSelector(state => Object.values(state.calendar.events));
  const tasks = useAppSelector(state => Object.values(state.calendar.tasks));

  const searchResults = [...events, ...tasks].filter(item =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  const renderResult = ({ item }: { item: any }) => (
    <Card style={styles.resultCard}>
      <Text style={[styles.resultTitle, { color: theme.colors.text.primary }]}>
        {item.title}
      </Text>
      <Text style={[styles.resultType, { color: theme.colors.text.tertiary }]}>
        {'startDate' in item ? 'Event' : 'Task'}
      </Text>
    </Card>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background.primary }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text.primary }]}>Search</Text>
        <Input
          value={query}
          onChangeText={setQuery}
          placeholder="Search events and tasks..."
          containerStyle={styles.searchInput}
        />
      </View>

      <FlatList
        data={query.length > 0 ? searchResults : []}
        renderItem={renderResult}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          query.length > 0 ? (
            <Text style={[styles.emptyText, { color: theme.colors.text.secondary }]}>
              No results found
            </Text>
          ) : null
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 16 },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 16 },
  searchInput: { marginBottom: 0 },
  list: { padding: 16 },
  resultCard: { marginBottom: 12 },
  resultTitle: { fontSize: 17, fontWeight: '600', marginBottom: 4 },
  resultType: { fontSize: 14 },
  emptyText: { fontSize: 17, textAlign: 'center', marginTop: 50 },
});

export default SearchScreen;
