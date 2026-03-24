import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleProp, View, ViewStyle, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { tokens } from '../theme';

type Props = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

const { width } = Dimensions.get('window');

function AmbientGlow() {
  return (
    <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, overflow: 'hidden' }} pointerEvents="none">
      <View style={{
        position: 'absolute',
        top: -width * 0.4,
        right: -width * 0.4,
        width: width * 1.5,
        height: width * 1.5,
        borderRadius: width,
        backgroundColor: tokens.colors.primary,
        opacity: 0.1,
      }} />
      <View style={{
        position: 'absolute',
        bottom: -width * 0.3,
        left: -width * 0.5,
        width: width * 1.3,
        height: width * 1.3,
        borderRadius: width,
        backgroundColor: tokens.colors.success || 'rgba(16, 185, 129, 1)',
        opacity: 0.05,
      }} />
    </View>
  );
}

export function Screen({ children, style }: Props) {
  return (
    <SafeAreaView
      style={[
        {
          flex: 1,
          backgroundColor: tokens.colors.background,
        },
        style,
      ]}
      edges={['top', 'bottom', 'left', 'right']}
    >
      <StatusBar style="light" />
      <View style={{ flex: 1, backgroundColor: tokens.colors.background }}>
        <AmbientGlow />
        {children}
      </View>
    </SafeAreaView>
  );
}

