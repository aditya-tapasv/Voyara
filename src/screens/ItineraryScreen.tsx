import React, { useMemo } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { GlassCard } from '../components/GlassCard';
import { PrimaryButton } from '../components/PrimaryButton';
import { Screen } from '../components/Screen';
import { StageStepper } from '../components/StageStepper';
import { getItineraryMeta } from '../data/mock/mockItinerary';
import type { RootStackParamList } from '../navigation/RootNavigator';
import { useVoyaraStore } from '../state/store';
import { tokens } from '../theme';

export default function ItineraryScreen() {
  const { stage, itinerary, resetAll, winCity, avgBudget, groupName } = useVoyaraStore();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const totalBudget = avgBudget ? avgBudget.hotel + avgBudget.food + avgBudget.activity : 0;
  const cityLabel = winCity || itinerary?.city || 'City';
  const { vibe, highlights } = useMemo(() => getItineraryMeta(cityLabel, totalBudget), [cityLabel, totalBudget]);

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ padding: tokens.spacing.lg, flexGrow: 1 }}>
        <StageStepper stage={stage} />

        <View style={{ marginBottom: tokens.spacing.xl, marginTop: tokens.spacing.xl, alignItems: 'center' }}>
          <Text
            style={{
              color: tokens.colors.mutedText,
              fontSize: 13,
              fontWeight: '800',
              textTransform: 'uppercase',
              letterSpacing: 2,
            }}
          >
            {groupName ? `${groupName}'s Trip` : 'Your Trip'}
          </Text>
          <Text
            style={{
              color: tokens.colors.text,
              fontSize: 44,
              fontWeight: '900',
              letterSpacing: -1,
              marginTop: tokens.spacing.sm,
              textAlign: 'center',
            }}
          >
            {cityLabel}
          </Text>
          <View
            style={{
              backgroundColor: 'rgba(16, 185, 129, 0.15)',
              paddingHorizontal: 16,
              paddingVertical: 8,
              borderRadius: 100,
              marginTop: 16,
              borderWidth: 1,
              borderColor: 'rgba(16, 185, 129, 0.3)',
            }}
          >
            <Text style={{ color: tokens.colors.success, fontSize: 13, fontWeight: '800' }}>
              Destination locked
            </Text>
          </View>
        </View>

        {itinerary ? (
          <View style={{ flex: 1 }}>
            <View style={{ marginBottom: tokens.spacing.xl }}>
              <GlassCard>
                <Text style={{ color: tokens.colors.text, fontSize: 16, fontWeight: '800', marginBottom: tokens.spacing.sm }}>
                  Trip Vibe
                </Text>
                <Text
                  style={{
                    color: tokens.colors.mutedText,
                    fontSize: 15,
                    fontWeight: '500',
                    lineHeight: 22,
                    marginBottom: tokens.spacing.md,
                  }}
                >
                  {vibe}
                </Text>

                <Text style={{ color: tokens.colors.text, fontSize: 16, fontWeight: '800', marginBottom: tokens.spacing.sm }}>
                  Highlights
                </Text>
                {highlights.map((highlight, index) => (
                  <Text
                    key={`${highlight}_${index}`}
                    style={{
                      color: tokens.colors.mutedText,
                      fontSize: 15,
                      fontWeight: '500',
                      marginBottom: tokens.spacing.xs,
                    }}
                  >
                    - {highlight}
                  </Text>
                ))}

                {avgBudget ? (
                  <View
                    style={{
                      marginTop: tokens.spacing.lg,
                      paddingTop: tokens.spacing.md,
                      borderTopWidth: 1,
                      borderColor: tokens.colors.border,
                    }}
                  >
                    <Text style={{ color: tokens.colors.text, fontSize: 16, fontWeight: '800', marginBottom: tokens.spacing.sm }}>
                      Budget Summary
                    </Text>
                    <Text style={{ color: tokens.colors.mutedText, fontSize: 14, fontWeight: '700' }}>
                      Est. Total: ${totalBudget} / person
                    </Text>
                    <Text style={{ color: tokens.colors.mutedText, fontSize: 13, fontWeight: '600', marginTop: 4 }}>
                      (Hotel: ${avgBudget.hotel}, Food: ${avgBudget.food}, Activities: ${avgBudget.activity})
                    </Text>
                  </View>
                ) : null}
              </GlassCard>
            </View>

            <Text
              style={{
                color: tokens.colors.text,
                fontSize: 24,
                fontWeight: '900',
                marginBottom: tokens.spacing.lg,
                letterSpacing: -0.5,
              }}
            >
              Your Plan
            </Text>

            {itinerary.days.map((day) => (
              <View key={day.dayLabel} style={{ marginBottom: tokens.spacing.lg }}>
                <GlassCard>
                  <Text style={{ color: tokens.colors.text, fontSize: 18, fontWeight: '900' }}>{day.dayLabel}</Text>
                  <View style={{ height: tokens.spacing.md }} />
                  {day.activities.map((activity, index) => (
                    <View
                      key={`${day.dayLabel}_${index}`}
                      style={{ marginBottom: tokens.spacing.md, flexDirection: 'row' }}
                    >
                      <Text style={{ color: tokens.colors.primary, fontWeight: '900', width: 60 }}>
                        {activity.time}
                      </Text>
                      <View style={{ flex: 1 }}>
                        <Text style={{ color: tokens.colors.text, fontWeight: '800' }}>{activity.title}</Text>
                        <Text style={{ color: tokens.colors.mutedText, fontWeight: '500', marginTop: 4 }}>
                          {activity.description}
                        </Text>
                      </View>
                    </View>
                  ))}
                </GlassCard>
              </View>
            ))}

            <View style={{ marginTop: 'auto', paddingBottom: tokens.spacing.xl, paddingTop: tokens.spacing.md }}>
              <PrimaryButton title="Vote on group activities" onPress={() => navigation.navigate('ActivityVote')} />
              <View style={{ height: tokens.spacing.md }} />
              <PrimaryButton title="Plan another trip" onPress={() => void resetAll()} />
            </View>
          </View>
        ) : (
          <GlassCard>
            <Text style={{ color: tokens.colors.text, fontWeight: '900', fontSize: 18 }}>No itinerary yet</Text>
            <Text style={{ color: tokens.colors.mutedText, fontWeight: '600', marginTop: 10 }}>
              Generate a plan by completing city and budget votes.
            </Text>
            <View style={{ height: tokens.spacing.lg }} />
            <PrimaryButton title="Start over" onPress={() => void resetAll()} />
          </GlassCard>
        )}
      </ScrollView>
    </Screen>
  );
}
