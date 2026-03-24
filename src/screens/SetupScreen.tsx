import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { GlassCard } from '../components/GlassCard';
import { PrimaryButton } from '../components/PrimaryButton';
import { Screen } from '../components/Screen';
import { TextInputField } from '../components/TextInputField';
import { useVoyaraStore } from '../state/store';
import { tokens } from '../theme';

export default function SetupScreen() {
  const {
    tripName: storeTripName,
    startDateISO,
    endDateISO,
    groupSize: storeGroupSize,
    updateTripDetails,
    startAddMembers,
  } = useVoyaraStore();

  const [tripName, setTripName] = useState(storeTripName);
  const [startDateText, setStartDateText] = useState(startDateISO ?? '');
  const [endDateText, setEndDateText] = useState(endDateISO ?? '');
  const [groupSizeText, setGroupSizeText] = useState(storeGroupSize ? storeGroupSize.toString() : '');

  const parsedSize = parseInt(groupSizeText.trim(), 10);
  const isSizeValid = !Number.isNaN(parsedSize) && parsedSize >= 2;
  const canContinue = tripName.trim().length >= 2 && isSizeValid;

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ padding: tokens.spacing.lg, flexGrow: 1 }}>
        <View style={{ marginBottom: tokens.spacing.xl, marginTop: tokens.spacing.md }}>
          <Text style={{ color: tokens.colors.text, fontSize: 34, fontWeight: '900', letterSpacing: -1 }}>
            Setup your trip
          </Text>
          <Text
            style={{
              color: tokens.colors.mutedText,
              fontSize: 16,
              fontWeight: '500',
              marginTop: tokens.spacing.sm,
              lineHeight: 24,
            }}
          >
            We'll use these details to generate your itinerary after the votes.
          </Text>
        </View>

        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
          <View style={{ flex: 1 }}>
            <GlassCard style={{ marginBottom: tokens.spacing.lg }}>
              <TextInputField
                label="Trip name *"
                value={tripName}
                onChangeText={setTripName}
                placeholder="e.g. Tokyo Spring Break"
              />
              <View style={{ height: tokens.spacing.md }} />
              <TextInputField
                label="Group size *"
                value={groupSizeText}
                onChangeText={setGroupSizeText}
                placeholder="e.g. 4"
                inputProps={{ keyboardType: 'number-pad' }}
              />
              <View style={{ height: tokens.spacing.md }} />
              <TextInputField
                label="Start date (optional)"
                value={startDateText}
                onChangeText={setStartDateText}
                placeholder="YYYY-MM-DD"
              />
              <View style={{ height: tokens.spacing.md }} />
              <TextInputField
                label="End date (optional)"
                value={endDateText}
                onChangeText={setEndDateText}
                placeholder="YYYY-MM-DD"
              />
            </GlassCard>

            <View style={{ marginTop: 'auto', paddingBottom: tokens.spacing.xl, paddingTop: tokens.spacing.lg }}>
              <PrimaryButton
                title="Add members"
                disabled={!canContinue}
                onPress={() => {
                  updateTripDetails({
                    tripName,
                    startDateISO: startDateText.trim().length ? startDateText.trim() : null,
                    endDateISO: endDateText.trim().length ? endDateText.trim() : null,
                    groupSize: parsedSize,
                  });
                  startAddMembers();
                }}
              />
            </View>
          </View>
        </KeyboardAvoidingView>
      </ScrollView>
    </Screen>
  );
}
