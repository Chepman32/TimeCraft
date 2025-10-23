import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../hooks/useTheme';
import { useAppSelector, useAppDispatch } from '../../hooks/useAppSelector';
import { setTheme, setTimeFormat } from '../../store/slices/uiSlice';
import { Card } from '../../components/common/Card';
import Icon from 'react-native-vector-icons/Ionicons';

const SettingsScreen: React.FC = () => {
  const theme = useTheme();
  const navigation = useNavigation();
  const dispatch = useAppDispatch();

  const themeMode = useAppSelector(state => state.ui.theme);
  const timeFormat = useAppSelector(state => state.ui.timeFormat);
  const notificationsEnabled = useAppSelector(state => state.ui.notifications.enabled);

  const settingsSections = [
    {
      title: 'Calendar',
      items: [
        { icon: 'calendar', label: 'Manage Calendars', onPress: () => navigation.navigate('CalendarManagement' as any) },
        { icon: 'time', label: 'Time Format', value: timeFormat, onPress: () => {} },
      ],
    },
    {
      title: 'Appearance',
      items: [
        { icon: 'color-palette', label: 'Theme', value: themeMode, onPress: () => {} },
      ],
    },
    {
      title: 'Notifications',
      items: [
        { icon: 'notifications', label: 'Enable Notifications', toggle: notificationsEnabled },
      ],
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background.primary }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text.primary }]}>Settings</Text>
      </View>

      <ScrollView style={styles.content}>
        {settingsSections.map((section, idx) => (
          <View key={idx} style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text.secondary }]}>
              {section.title}
            </Text>
            <Card>
              {section.items.map((item, itemIdx) => (
                <TouchableOpacity
                  key={itemIdx}
                  style={[
                    styles.settingItem,
                    itemIdx < section.items.length - 1 && { borderBottomWidth: 1, borderBottomColor: theme.colors.separator.opaque },
                  ]}
                  onPress={item.onPress}
                  disabled={!item.onPress}
                >
                  <View style={styles.settingLeft}>
                    <Icon name={item.icon} size={24} color={theme.colors.text.secondary} />
                    <Text style={[styles.settingLabel, { color: theme.colors.text.primary }]}>
                      {item.label}
                    </Text>
                  </View>
                  {item.value && (
                    <Text style={[styles.settingValue, { color: theme.colors.text.tertiary }]}>
                      {item.value}
                    </Text>
                  )}
                  {item.toggle !== undefined && (
                    <Switch value={item.toggle} onValueChange={() => {}} />
                  )}
                  {item.onPress && !item.toggle && (
                    <Icon name="chevron-forward" size={20} color={theme.colors.text.quaternary} />
                  )}
                </TouchableOpacity>
              ))}
            </Card>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 16 },
  title: { fontSize: 28, fontWeight: '700' },
  content: { flex: 1 },
  section: { marginBottom: 24, paddingHorizontal: 16 },
  sectionTitle: { fontSize: 13, fontWeight: '600', marginBottom: 8, textTransform: 'uppercase' },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  settingLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  settingLabel: { fontSize: 17 },
  settingValue: { fontSize: 15, marginRight: 8 },
});

export default SettingsScreen;
