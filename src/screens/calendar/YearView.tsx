import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

const YearView: React.FC = () => {
  const theme = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background.primary }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text.primary }]}>Year View</Text>
      </View>
      <ScrollView style={styles.content}>
        <Text style={[styles.placeholder, { color: theme.colors.text.secondary }]}>
          Year View - 12 mini calendars in grid
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 16 },
  title: { fontSize: 28, fontWeight: '700' },
  content: { flex: 1, padding: 16 },
  placeholder: { fontSize: 17, textAlign: 'center', marginTop: 100 },
});

export default YearView;
