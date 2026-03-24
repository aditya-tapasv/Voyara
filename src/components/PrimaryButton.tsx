import React from 'react';
import { Pressable, StyleProp, Text, View, ViewStyle } from 'react-native';
import { tokens } from '../theme';

type Props = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function PrimaryButton({ title, onPress, disabled, style }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        {
          opacity: disabled ? 0.45 : 1,
          transform: pressed ? [{ scale: 0.97 }] : [{ scale: 1 }],
        },
        style as object,
      ]}
    >
      <View
        style={{
          borderRadius: tokens.radii.full,
          paddingVertical: tokens.spacing.md,
          paddingHorizontal: tokens.spacing.lg,
          backgroundColor: tokens.colors.primary,
          alignItems: 'center',
          justifyContent: 'center',
          shadowColor: tokens.colors.primary,
          shadowOpacity: 0.35,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: 8 },
        }}
      >
        <Text
          style={{
            color: '#FFFFFF',
            fontWeight: '700',
            fontSize: tokens.typography.body.fontSize,
          }}
        >
          {title}
        </Text>
      </View>
    </Pressable>
  );
}

