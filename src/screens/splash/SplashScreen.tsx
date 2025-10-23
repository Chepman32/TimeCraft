import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  StatusBar,
  Text,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withSequence,
  runOnJS,
} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { useTheme } from '../../hooks/useTheme';
import Database from '../../database';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

type SplashScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Splash'>;

const SplashScreen: React.FC = () => {
  const theme = useTheme();
  const navigation = useNavigation<SplashScreenNavigationProp>();
  const logoOpacity = useSharedValue(0);
  const logoScale = useSharedValue(0.3);
  const screenOpacity = useSharedValue(1);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      // Initialize database
      await Database.init();

      // Animate logo entrance
      logoOpacity.value = withTiming(1, { duration: 300 });
      logoScale.value = withSpring(1, { damping: 15, stiffness: 150 });

      // Wait for animation
      setTimeout(() => {
        // Pulse animation
        logoScale.value = withSequence(
          withSpring(1.05, { damping: 10 }),
          withSpring(1, { damping: 15 })
        );

        // Navigate after delay
        setTimeout(() => {
          screenOpacity.value = withTiming(0, { duration: 300 }, () => {
            runOnJS(navigateToNext)();
          });
        }, 1000);
      }, 1500);
    } catch (error) {
      console.error('App initialization failed:', error);
      // Navigate anyway with error state
      setTimeout(() => {
        navigateToNext();
      }, 2000);
    }
  };

  const navigateToNext = () => {
    // Check if user has completed onboarding
    // For now, always go to onboarding
    navigation.replace('Onboarding');
  };

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const screenAnimatedStyle = useAnimatedStyle(() => ({
    opacity: screenOpacity.value,
  }));

  return (
    <Animated.View
      style={[styles.container, { backgroundColor: theme.colors.background.primary }, screenAnimatedStyle]}
    >
      <StatusBar barStyle={theme.isDark ? 'light-content' : 'dark-content'} />
      <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
        <View style={[styles.logoCircle, { borderColor: theme.colors.primary }]}>
          <View style={[styles.clockHand, styles.hourHand, { backgroundColor: theme.colors.primary }]} />
          <View style={[styles.clockHand, styles.minuteHand, { backgroundColor: theme.colors.primary }]} />
          <View style={[styles.centerDot, { backgroundColor: theme.colors.primary }]} />
        </View>
        <Text style={[styles.appName, { color: theme.colors.text.primary }]}>TimeCraft</Text>
        <Text style={[styles.tagline, { color: theme.colors.text.tertiary }]}>Craft Your Perfect Day</Text>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
  },
  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  clockHand: {
    position: 'absolute',
    borderRadius: 2,
  },
  hourHand: {
    width: 4,
    height: 35,
    top: 30,
    transform: [{ rotate: '-30deg' }],
  },
  minuteHand: {
    width: 3,
    height: 45,
    top: 25,
    transform: [{ rotate: '90deg' }],
  },
  centerDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  appName: {
    fontSize: 34,
    fontWeight: '700',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 17,
    fontWeight: '400',
  },
});

export default SplashScreen;
