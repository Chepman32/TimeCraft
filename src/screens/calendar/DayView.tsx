import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

const DayView: React.FC = () => {
  const theme = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background.primary }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text.primary }]}>Day View</Text>
      </View>
      <ScrollView style={styles.content}>
        <Text style={[styles.placeholder, { color: theme.colors.text.secondary }]}>
          Day View - Detailed timeline for single day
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

export default DayView;
