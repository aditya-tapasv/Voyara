import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { tokens } from '../theme';

type Props = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function GlassCard({ children, style }: Props) {
  return (
    <View
      style={[
        {
          borderRadius: tokens.radii.lg,
          backgroundColor: 'rgba(255, 255, 255, 0.03)',
          borderWidth: 1,
          borderColor: 'rgba(255, 255, 255, 0.12)',
          padding: tokens.spacing.lg,
          shadowColor: tokens.colors.primary,
          shadowOpacity: 0.12,
          shadowRadius: 24,
          shadowOffset: { width: 0, height: 0 },
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

