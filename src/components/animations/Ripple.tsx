import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';

interface RippleProps {
  x: number;
  y: number;
  color?: string;
  size?: number;
  onComplete?: () => void;
}

export const Ripple: React.FC<RippleProps> = ({
  x,
  y,
  color = '#007AFF',
  size = 100,
  onComplete,
}) => {
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0.5);

  useEffect(() => {
    scale.value = withTiming(2, {
      duration: 600,
      easing: Easing.out(Easing.exp),
    }, () => {
      if (onComplete) {
        onComplete();
      }
    });

    opacity.value = withSequence(
      withTiming(0.5, { duration: 100 }),
      withTiming(0, { duration: 500 })
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        styles.ripple,
        {
          left: x - size / 2,
          top: y - size / 2,
          width: size,
          height: size,
          borderRadius: size / 2,
          borderColor: color,
        },
        animatedStyle,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  ripple: {
    position: 'absolute',
    borderWidth: 2,
  },
});
