import ReactNativeHapticFeedback from 'react-native-haptic-feedback';

const options = {
  enableVibrateFallback: true,
  ignoreAndroidSystemSettings: false,
};

export const triggerHaptic = (type: 'impactLight' | 'impactMedium' | 'impactHeavy' | 'selection' | 'notificationSuccess' | 'notificationWarning' | 'notificationError') => {
  ReactNativeHapticFeedback.trigger(type, options);
};

export const haptics = {
  light: () => triggerHaptic('impactLight'),
  medium: () => triggerHaptic('impactMedium'),
  heavy: () => triggerHaptic('impactHeavy'),
  selection: () => triggerHaptic('selection'),
  success: () => triggerHaptic('notificationSuccess'),
  warning: () => triggerHaptic('notificationWarning'),
  error: () => triggerHaptic('notificationError'),
};
