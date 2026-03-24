import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { tokens } from '../theme';
import { STAGE_ORDER, type Stage } from '../utils/voyaraConstants';

const stageLabel: Record<Stage, string> = {
  ONBOARDING: 'Onboarding',
  SETUP: 'Setup',
  ADD_MEMBERS: 'Members',
  CITY_VOTE: 'City Vote',
  BUDGET_VOTE: 'Budget',
  GENERATING: 'Generating',
  ITINERARY: 'Itinerary',
};

type Props = {
  stage: Stage;
};

export function StageStepper({ stage }: Props) {
  const currentIndex = STAGE_ORDER.indexOf(stage);

  return (
    <View style={styles.row}>
      {STAGE_ORDER.map((s, idx) => {
        const isDone = idx < currentIndex;
        const isCurrent = idx === currentIndex;
        return (
          <View key={s} style={styles.step}>
            <View
              style={[
                styles.dot,
                isDone ? styles.dotDone : null,
                isCurrent ? styles.dotCurrent : null,
              ]}
            />
            <Text
              numberOfLines={1}
              style={[
                styles.label,
                isDone ? styles.labelDone : null,
                isCurrent ? styles.labelCurrent : null,
              ]}
            >
              {stageLabel[s]}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: tokens.spacing.lg,
  },
  step: {
    width: '48%',
    marginBottom: tokens.spacing.sm,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: tokens.radii.full,
    backgroundColor: tokens.colors.border,
    marginBottom: 6,
  },
  dotDone: {
    backgroundColor: tokens.colors.success,
  },
  dotCurrent: {
    backgroundColor: tokens.colors.primary,
    transform: [{ scale: 1.5 }],
  },
  label: {
    color: tokens.colors.mutedText,
    fontSize: tokens.typography.helper.fontSize,
    fontWeight: '700',
  },
  labelDone: {
    color: tokens.colors.success,
  },
  labelCurrent: {
    color: tokens.colors.text,
  },
});

