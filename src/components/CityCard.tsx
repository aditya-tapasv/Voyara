import React, { useEffect, useRef } from 'react';
import { Pressable, Text, Animated } from 'react-native';
import { tokens } from '../theme';

type Props = {
  city: string;
  vote: 'unset' | 'yes' | 'no';
  onPress: () => void;
};

export function CityCard({ city, vote, onPress }: Props) {
  const isSelected = vote !== 'unset';
  const scale = useRef(new Animated.Value(isSelected ? 1.02 : 1)).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: isSelected ? 1.02 : 1,
      useNativeDriver: true,
      friction: 5,
      tension: 100,
    }).start();
  }, [isSelected, scale]);

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.96,
      useNativeDriver: true,
      friction: 5,
      tension: 100,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: isSelected ? 1.02 : 1,
      useNativeDriver: true,
      friction: 5,
      tension: 100,
    }).start();
  };

  const borderColor =
    vote === 'yes'
      ? tokens.colors.success
      : vote === 'no'
        ? tokens.colors.error
        : 'rgba(255, 255, 255, 0.15)';

  const backgroundColor =
    vote === 'yes'
      ? 'rgba(16, 185, 129, 0.2)'
      : vote === 'no'
        ? 'rgba(239, 68, 68, 0.15)'
        : 'rgba(255, 255, 255, 0.03)';

  const textColor = vote === 'unset' ? tokens.colors.mutedText : tokens.colors.text;
  const shadowColor = vote === 'yes' ? tokens.colors.success : vote === 'no' ? tokens.colors.error : 'transparent';

  return (
    <Pressable onPress={onPress} onPressIn={handlePressIn} onPressOut={handlePressOut}>
      <Animated.View
        style={{
          borderRadius: tokens.radii.md,
          paddingVertical: 18,
          paddingHorizontal: tokens.spacing.xl,
          borderWidth: 1.5,
          borderColor,
          backgroundColor,
          alignItems: 'center',
          justifyContent: 'center',
          minWidth: 140,
          marginRight: tokens.spacing.sm,
          shadowColor,
          shadowOpacity: isSelected ? 0.35 : 0,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: 0 },
          transform: [{ scale }],
        }}
      >
        <Text style={{ color: textColor, fontWeight: '800', fontSize: tokens.typography.subheading.fontSize }}>{city}</Text>
      </Animated.View>
    </Pressable>
  );
}

