import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { useTheme } from '../../hooks/useTheme';
import { haptics } from '../../utils/haptics';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface SnackbarProps {
  message: string;
  action?: {
    label: string;
    onPress: () => void;
  };
  duration?: number;
  onDismiss: () => void;
}

export const Snackbar: React.FC<SnackbarProps> = ({
  message,
  action,
  duration = 3000,
  onDismiss,
}) => {
  const theme = useTheme();
  const translateY = useSharedValue(100);

  useEffect(() => {
    translateY.value = withSpring(0, { damping: 20, stiffness: 300 });

    const timer = setTimeout(() => {
      dismissSnackbar();
    }, duration);

    return () => clearTimeout(timer);
  }, []);

  const dismissSnackbar = () => {
    translateY.value = withTiming(100, { duration: 200 }, () => {
      runOnJS(onDismiss)();
    });
  };

  const handleActionPress = () => {
    haptics.light();
    if (action) {
      action.onPress();
    }
    dismissSnackbar();
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.text.primary,
        },
        animatedStyle,
      ]}
    >
      <Text style={[styles.message, { color: theme.colors.text.inverse }]}>
        {message}
      </Text>
      {action && (
        <TouchableOpacity onPress={handleActionPress} style={styles.actionButton}>
          <Text style={[styles.actionText, { color: theme.colors.primary }]}>
            {action.label}
          </Text>
        </TouchableOpacity>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  message: {
    flex: 1,
    fontSize: 14,
    marginRight: 12,
  },
  actionButton: {
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
