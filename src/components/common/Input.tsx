import React from 'react';
import {
  TextInput,
  View,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TextInputProps,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  containerStyle,
  style,
  ...props
}) => {
  const theme = useTheme();

  const inputStyle: TextStyle = {
    backgroundColor: theme.colors.background.secondary,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    fontSize: theme.fontSizes.body,
    color: theme.colors.text.primary,
    borderWidth: 1,
    borderColor: error ? theme.colors.error : theme.colors.separator.opaque,
  };

  const labelStyle: TextStyle = {
    fontSize: theme.fontSizes.callout,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.xs,
    fontWeight: theme.fontWeights.medium,
  };

  const errorStyle: TextStyle = {
    fontSize: theme.fontSizes.caption1,
    color: theme.colors.error,
    marginTop: theme.spacing.xxs,
  };

  return (
    <View style={containerStyle}>
      {label && <Text style={labelStyle}>{label}</Text>}
      <TextInput
        style={[inputStyle, style]}
        placeholderTextColor={theme.colors.text.quaternary}
        {...props}
      />
      {error && <Text style={errorStyle}>{error}</Text>}
    </View>
  );
};
