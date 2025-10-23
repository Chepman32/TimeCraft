import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { OnboardingStackParamList } from '../../navigation/OnboardingNavigator';
import { Button } from '../../components/common/Button';
import { useTheme } from '../../hooks/useTheme';
import Icon from 'react-native-vector-icons/Ionicons';

type WelcomeScreenNavigationProp = StackNavigationProp<OnboardingStackParamList, 'Welcome'>;

const WelcomeScreen: React.FC = () => {
  const theme = useTheme();
  const navigation = useNavigation<WelcomeScreenNavigationProp>();

  const features = [
    {
      icon: 'calendar-sharp',
      title: 'Powerful Organization',
      description: 'Manage events and tasks effortlessly',
    },
    {
      icon: 'sparkles',
      title: 'Beautiful Design',
      description: 'Elegant interface with smooth animations',
    },
    {
      icon: 'cloud-offline',
      title: 'Works Offline',
      description: 'Full functionality without internet',
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background.primary }]}>
      <StatusBar barStyle={theme.isDark ? 'light-content' : 'dark-content'} />

      <View style={styles.content}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <View style={[styles.logoCircle, { borderColor: theme.colors.primary }]}>
            <View style={[styles.clockHand, styles.hourHand, { backgroundColor: theme.colors.primary }]} />
            <View style={[styles.clockHand, styles.minuteHand, { backgroundColor: theme.colors.primary }]} />
            <View style={[styles.centerDot, { backgroundColor: theme.colors.primary }]} />
          </View>
        </View>

        {/* App Name */}
        <Text style={[styles.appName, { color: theme.colors.text.primary }]}>TimeCraft</Text>
        <Text style={[styles.tagline, { color: theme.colors.text.secondary }]}>
          Craft Your Perfect Day
        </Text>

        {/* Features */}
        <View style={styles.featuresContainer}>
          {features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <View style={[styles.iconContainer, { backgroundColor: theme.colors.fill.tertiary }]}>
                <Icon name={feature.icon} size={24} color={theme.colors.primary} />
              </View>
              <View style={styles.featureText}>
                <Text style={[styles.featureTitle, { color: theme.colors.text.primary }]}>
                  {feature.title}
                </Text>
                <Text style={[styles.featureDescription, { color: theme.colors.text.secondary }]}>
                  {feature.description}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Bottom Actions */}
      <View style={styles.bottomActions}>
        <Button
          title="Get Started"
          onPress={() => navigation.navigate('Permissions')}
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
    paddingHorizontal: 32,
    paddingTop: 60,
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 32,
  },
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  clockHand: {
    position: 'absolute',
    borderRadius: 2,
  },
  hourHand: {
    width: 3,
    height: 30,
    top: 25,
    transform: [{ rotate: '-30deg' }],
  },
  minuteHand: {
    width: 2,
    height: 38,
    top: 22,
    transform: [{ rotate: '90deg' }],
  },
  centerDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  appName: {
    fontSize: 34,
    fontWeight: '700',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 20,
    marginBottom: 48,
  },
  featuresContainer: {
    width: '100%',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 15,
  },
  bottomActions: {
    padding: 24,
  },
});

export default WelcomeScreen;
