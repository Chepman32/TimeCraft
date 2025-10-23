import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { OnboardingStackParamList } from '../../navigation/OnboardingNavigator';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { useTheme } from '../../hooks/useTheme';
import Icon from 'react-native-vector-icons/Ionicons';
import { request, PERMISSIONS, RESULTS } from 'react-native-permissions';

type PermissionsScreenNavigationProp = StackNavigationProp<OnboardingStackParamList, 'Permissions'>;

const PermissionsScreen: React.FC = () => {
  const theme = useTheme();
  const navigation = useNavigation<PermissionsScreenNavigationProp>();
  const [notificationGranted, setNotificationGranted] = useState(false);
  const [calendarGranted, setCalendarGranted] = useState(false);

  const requestNotificationPermission = async () => {
    try {
      const result = await request(PERMISSIONS.IOS.NOTIFICATIONS);
      if (result === RESULTS.GRANTED) {
        setNotificationGranted(true);
      }
    } catch (error) {
      console.error('Permission request failed:', error);
    }
  };

  const requestCalendarPermission = async () => {
    try {
      const result = await request(PERMISSIONS.IOS.CALENDARS);
      if (result === RESULTS.GRANTED) {
        setCalendarGranted(true);
      }
    } catch (error) {
      console.error('Permission request failed:', error);
    }
  };

  const handleContinue = () => {
    if (notificationGranted) {
      navigation.navigate('Setup');
    } else {
      Alert.alert(
        'Notifications Recommended',
        'Notifications help you stay on top of your events. You can enable them later in settings.',
        [
          { text: 'Continue Anyway', onPress: () => navigation.navigate('Setup') },
          { text: 'Enable', onPress: requestNotificationPermission },
        ]
      );
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background.primary }]}>
      <StatusBar barStyle={theme.isDark ? 'light-content' : 'dark-content'} />

      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.colors.text.primary }]}>
          We need a few permissions
        </Text>
        <Text style={[styles.subtitle, { color: theme.colors.text.secondary }]}>
          To give you the best experience
        </Text>

        <View style={styles.progressContainer}>
          <View style={[styles.progressDot, { backgroundColor: theme.colors.fill.tertiary }]} />
          <View style={[styles.progressDot, { backgroundColor: theme.colors.primary }]} />
          <View style={[styles.progressDot, { backgroundColor: theme.colors.fill.tertiary }]} />
        </View>

        <View style={styles.cardsContainer}>
          {/* Notifications Permission */}
          <Card style={styles.permissionCard}>
            <View style={styles.permissionContent}>
              <View style={[styles.iconCircle, { backgroundColor: theme.colors.fill.tertiary }]}>
                <Icon name="notifications" size={24} color={theme.colors.primary} />
              </View>
              <View style={styles.permissionText}>
                <Text style={[styles.permissionTitle, { color: theme.colors.text.primary }]}>
                  Notifications
                </Text>
                <Text style={[styles.permissionDescription, { color: theme.colors.text.secondary }]}>
                  Get reminded about your events and tasks
                </Text>
              </View>
              {notificationGranted ? (
                <Icon name="checkmark-circle" size={28} color={theme.colors.success} />
              ) : (
                <Button
                  title="Grant"
                  onPress={requestNotificationPermission}
                  size="small"
                  variant="primary"
                />
              )}
            </View>
          </Card>

          {/* Calendar Permission */}
          <Card style={styles.permissionCard}>
            <View style={styles.permissionContent}>
              <View style={[styles.iconCircle, { backgroundColor: theme.colors.fill.tertiary }]}>
                <Icon name="calendar" size={24} color={theme.colors.secondary} />
              </View>
              <View style={styles.permissionText}>
                <Text style={[styles.permissionTitle, { color: theme.colors.text.primary }]}>
                  Calendar Access
                </Text>
                <Text style={[styles.permissionDescription, { color: theme.colors.text.secondary }]}>
                  Sync with your device calendar (Optional)
                </Text>
              </View>
              {calendarGranted ? (
                <Icon name="checkmark-circle" size={28} color={theme.colors.success} />
              ) : (
                <Button
                  title="Grant"
                  onPress={requestCalendarPermission}
                  size="small"
                  variant="outline"
                />
              )}
            </View>
          </Card>
        </View>
      </View>

      <View style={styles.bottomActions}>
        <Button
          title="Continue"
          onPress={handleContinue}
          size="large"
          fullWidth
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 17,
    marginBottom: 24,
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 32,
    gap: 8,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  cardsContainer: {
    gap: 16,
  },
  permissionCard: {
    padding: 16,
  },
  permissionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  permissionText: {
    flex: 1,
  },
  permissionTitle: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 4,
  },
  permissionDescription: {
    fontSize: 15,
  },
  bottomActions: {
    padding: 24,
  },
});

export default PermissionsScreen;
