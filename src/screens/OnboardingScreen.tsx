import React, { useMemo, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { Screen } from '../components/Screen';
import { GlassCard } from '../components/GlassCard';
import { PrimaryButton } from '../components/PrimaryButton';
import { TextInputField } from '../components/TextInputField';
import { tokens } from '../theme';
import { useVoyaraStore } from '../state/store';

export default function OnboardingScreen() {
  const { groupName, members, initializeOnboarding } = useVoyaraStore();

  const initialMeName = useMemo(() => members[0]?.name ?? '', [members]);
  const [meName, setMeName] = useState(initialMeName);
  const [localGroupName, setLocalGroupName] = useState(groupName);

  const canContinue = meName.trim().length >= 2 && localGroupName.trim().length >= 2;

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={{
          padding: tokens.spacing.lg,
          flexGrow: 1,
        }}
      >
        <View style={{ marginBottom: tokens.spacing.lg }}>
          <Text style={{ color: tokens.colors.text, fontSize: tokens.typography.display.fontSize, fontWeight: '800' }}>
            Voyara
          </Text>
          <Text style={{ color: tokens.colors.mutedText, fontSize: 15, fontWeight: '600', marginTop: 10 }}>
            Plan your next group trip with votes everyone can trust.
          </Text>
        </View>

        <GlassCard>
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <TextInputField label="Your name" value={meName} onChangeText={setMeName} placeholder="e.g. Aditya" />
            <View style={{ height: tokens.spacing.md }} />
            <TextInputField
              label="Group name"
              value={localGroupName}
              onChangeText={setLocalGroupName}
              placeholder="e.g. Weekend crew"
            />

            <View style={{ height: tokens.spacing.xl }} />

            <PrimaryButton
              title="Continue"
              disabled={!canContinue}
              onPress={() => initializeOnboarding({ groupName: localGroupName, meName })}
            />
          </KeyboardAvoidingView>
        </GlassCard>
      </ScrollView>
    </Screen>
  );
}

