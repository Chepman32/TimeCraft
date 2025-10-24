import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { useTheme } from '../../hooks/useTheme';
import { haptics } from '../../utils/haptics';
import Icon from 'react-native-vector-icons/Ionicons';

interface FABMenuItem {
  icon: string;
  label: string;
  color: string;
  onPress: () => void;
}

interface FABMenuProps {
  items: FABMenuItem[];
  mainIcon?: string;
}

export const FABMenu: React.FC<FABMenuProps> = ({
  items,
  mainIcon = 'add',
}) => {
  const theme = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const openValue = useSharedValue(0);

  const toggleMenu = () => {
    haptics.light();
    const newValue = isOpen ? 0 : 1;
    openValue.value = withSpring(newValue, {
      damping: 15,
      stiffness: 300,
      mass: 0.5,
    });
    setIsOpen(!isOpen);
  };

  const mainButtonStyle = useAnimatedStyle(() => {
    const rotation = interpolate(openValue.value, [0, 1], [0, 45]);

    return {
      transform: [{ rotate: `${rotation}deg` }],
    };
  });

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: withTiming(openValue.value * 0.5, { duration: 200 }),
    pointerEvents: openValue.value > 0 ? 'auto' : 'none' as any,
  }));

  const renderMenuItem = (item: FABMenuItem, index: number) => {
    const menuItemStyle = useAnimatedStyle(() => {
      const angle = 160 - (index * 40);
      const distance = interpolate(openValue.value, [0, 1], [0, 100]);
      const radian = (angle * Math.PI) / 180;

      const translateX = Math.cos(radian) * distance;
      const translateY = -Math.sin(radian) * distance;

      return {
        transform: [
          { translateX },
          { translateY },
          { scale: openValue.value },
        ],
        opacity: openValue.value,
      };
    });

    return (
      <Animated.View key={index} style={[styles.menuItem, menuItemStyle]}>
        <View style={styles.menuItemContent}>
          <Text style={[styles.menuItemLabel, { color: theme.colors.text.primary }]}>
            {item.label}
          </Text>
          <TouchableOpacity
            style={[
              styles.menuItemButton,
              { backgroundColor: item.color },
              theme.shadows.md,
            ]}
            onPress={() => {
              item.onPress();
              toggleMenu();
            }}
          >
            <Icon name={item.icon} size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.backdrop, backdropStyle]}>
        <TouchableOpacity
          style={StyleSheet.absoluteFill}
          onPress={toggleMenu}
          activeOpacity={1}
        />
      </Animated.View>

      {items.map((item, index) => renderMenuItem(item, index))}

      <Animated.View style={mainButtonStyle}>
        <TouchableOpacity
          style={[
            styles.mainButton,
            { backgroundColor: theme.colors.primary },
            theme.shadows.lg,
          ]}
          onPress={toggleMenu}
        >
          <Icon name={mainIcon} size={28} color={theme.colors.text.inverse} />
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: 16,
    bottom: 24,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000000',
    right: -1000,
    left: -1000,
    top: -1000,
    bottom: -1000,
  },
  mainButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuItem: {
    position: 'absolute',
    right: 0,
    bottom: 0,
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginRight: 12,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  menuItemButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
