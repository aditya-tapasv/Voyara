import React, { useState } from 'react';
import { StyleProp, Text, TextInput, TextInputProps, View, ViewStyle } from 'react-native';
import { tokens } from '../theme';

type Props = {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  containerStyle?: StyleProp<ViewStyle>;
  inputProps?: Omit<TextInputProps, 'value' | 'onChangeText' | 'placeholder'>;
  editable?: boolean;
};

export function TextInputField({
  label,
  value,
  onChangeText,
  placeholder,
  containerStyle,
  inputProps,
  editable = true,
}: Props) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={containerStyle}>
      {label ? (
        <Text style={{ color: tokens.colors.mutedText, fontSize: tokens.typography.label.fontSize, fontWeight: '600', marginBottom: tokens.spacing.sm }}>
          {label}
        </Text>
      ) : null}
      <View
        style={{
          backgroundColor: tokens.colors.surface2,
          borderColor: isFocused ? tokens.colors.primary : tokens.colors.border,
          borderWidth: 1,
          borderRadius: tokens.radii.md,
          paddingHorizontal: tokens.spacing.md,
          paddingVertical: 14,
          opacity: editable ? 1 : 0.6,
        }}
      >
        <TextInput
          placeholder={placeholder}
          placeholderTextColor="rgba(255,255,255,0.3)"
          value={value}
          onChangeText={onChangeText}
          editable={editable}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={{
            color: tokens.colors.text,
            fontSize: tokens.typography.body.fontSize,
            fontWeight: '600',
            padding: 0,
          }}
          autoCapitalize="sentences"
          {...inputProps}
        />
      </View>
    </View>
  );
}

