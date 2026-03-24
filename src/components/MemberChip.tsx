import React, { useEffect, useRef } from 'react';
import { Pressable, Text, Animated } from 'react-native';
import { tokens } from '../theme';
import type { Member } from '../state/store';

type Props = {
  member: Member;
  selected?: boolean;
  onPress?: () => void;
};

export function MemberChip({ member, selected, onPress }: Props) {
  const scale = useRef(new Animated.Value(selected ? 1.02 : 1)).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: selected ? 1.02 : 1,
      useNativeDriver: true,
      friction: 5,
      tension: 100,
    }).start();
  }, [selected, scale]);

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
      toValue: selected ? 1.02 : 1,
      useNativeDriver: true,
      friction: 5,
      tension: 100,
    }).start();
  };

  return (
    <Pressable onPress={onPress} onPressIn={handlePressIn} onPressOut={handlePressOut} disabled={!onPress}>
      <Animated.View
        style={{
          paddingHorizontal: tokens.spacing.md,
          paddingVertical: 10,
          borderRadius: tokens.radii.full,
          borderWidth: 1,
          borderColor: selected ? tokens.colors.primary : 'rgba(255, 255, 255, 0.15)',
          backgroundColor: selected ? 'rgba(59, 130, 246, 0.2)' : 'rgba(255, 255, 255, 0.03)',
          transform: [{ scale }],
          shadowColor: selected ? tokens.colors.primary : 'transparent',
          shadowOpacity: selected ? 0.35 : 0,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: 0 },
        }}
      >
        <Text style={{ color: selected ? tokens.colors.text : tokens.colors.mutedText, fontWeight: '700', fontSize: tokens.typography.label.fontSize }}>
          {member.name}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

