import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { GlassCard } from '../components/GlassCard';
import { PrimaryButton } from '../components/PrimaryButton';
import { Screen } from '../components/Screen';
import { StageStepper } from '../components/StageStepper';
import { generateItinerary } from '../services/itinerary/generateItinerary';
import { useVoyaraStore } from '../state/store';
import { tokens } from '../theme';

const LOADING_MESSAGES = [
  'Finding hidden gems...',
  'Balancing your budget...',
  'Mapping the routes...',
  'Curating the best experiences...',
];

export default function GeneratingScreen() {
  const { stage, winCity, avgBudget, itinerary, generationId, resetAll, setItinerary } = useVoyaraStore();
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setMsgIdx((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 800);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (stage !== 'GENERATING' || !winCity || !avgBudget || !generationId || itinerary) {
      return;
    }

    const city = winCity;
    const budget = avgBudget;
    const currentGenerationId = generationId;
    let isActive = true;

    async function processItinerary() {
      try {
        const [nextItinerary] = await Promise.all([
          generateItinerary({ city, budget }),
          new Promise((resolve) => setTimeout(resolve, 3200)),
        ]);

        if (isActive) {
          setItinerary({ itinerary: nextItinerary, generationId: currentGenerationId });
        }
      } catch (error) {
        console.warn('[GeneratingScreen] Unable to finish itinerary generation.', error);
      }
    }

    void processItinerary();

    return () => {
      isActive = false;
    };
  }, [avgBudget, generationId, itinerary, setItinerary, stage, winCity]);

  const totalBudget = avgBudget ? avgBudget.hotel + avgBudget.food + avgBudget.activity : null;

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ padding: tokens.spacing.lg, flexGrow: 1 }}>
        <StageStepper stage={stage} />

        <GlassCard>
          <Text
            style={{
              color: tokens.colors.text,
              fontSize: tokens.typography.heading.fontSize,
              fontWeight: '900',
            }}
          >
            Generating your itinerary
          </Text>
          <Text style={{ color: tokens.colors.mutedText, marginTop: 10, fontSize: 15, fontWeight: '600' }}>
            {winCity ? `City: ${winCity}` : 'City pending'}
            {totalBudget !== null ? ` | Avg budget: $${totalBudget}` : ''}
          </Text>

          <View style={{ height: tokens.spacing.xl }} />

          <ActivityIndicator size="large" color={tokens.colors.primary} />

          <Text
            style={{
              color: tokens.colors.primary,
              textAlign: 'center',
              marginTop: tokens.spacing.lg,
              fontWeight: '700',
              fontSize: 16,
            }}
          >
            {LOADING_MESSAGES[msgIdx]}
          </Text>

          <View style={{ height: tokens.spacing.lg }} />

          <Text style={{ color: tokens.colors.mutedText, fontWeight: '700', textAlign: 'center' }}>
            Powered by Gemini with a safe local fallback
          </Text>

          <View style={{ height: tokens.spacing.xl }} />

          <PrimaryButton title="Start over" onPress={() => void resetAll()} />
        </GlassCard>
      </ScrollView>
    </Screen>
  );
}
