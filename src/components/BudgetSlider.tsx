import React, { useMemo } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { tokens } from '../theme';
import { BUDGET_MAX, BUDGET_MIN, BUDGET_STEP } from '../utils/voyaraConstants';

type Props = {
  value: number | null;
  onChange: (next: number) => void;
};

function formatBudget(value: number) {
  return `$${value}`;
}

export function BudgetSlider({ value, onChange }: Props) {
  const options = useMemo(() => {
    const arr: number[] = [];
    for (let v = BUDGET_MIN; v <= BUDGET_MAX; v += BUDGET_STEP) arr.push(v);
    return arr;
  }, []);

  const selected = value ?? BUDGET_MIN;
  const percent =
    ((selected - BUDGET_MIN) / Math.max(1, BUDGET_MAX - BUDGET_MIN)) * 100;

  return (
    <View>
      <Text style={{ color: tokens.colors.text, fontWeight: '700', fontSize: tokens.typography.body.fontSize, marginBottom: tokens.spacing.sm }}>
        {formatBudget(selected)} <Text style={{ color: tokens.colors.mutedText, fontSize: tokens.typography.label.fontSize }}>/ person</Text>
      </Text>

      <View style={{ height: 12, borderRadius: tokens.radii.full, backgroundColor: tokens.colors.surface2, overflow: 'hidden', borderWidth: 1, borderColor: tokens.colors.border }}>
        <View
          style={{
            width: `${percent}%`,
            height: '100%',
            backgroundColor: tokens.colors.primary,
          }}
        />
      </View>

      <View style={{ flexDirection: 'row', marginTop: tokens.spacing.md, marginBottom: tokens.spacing.sm }}>
        <Pressable
          onPress={() => onChange(Math.max(BUDGET_MIN, selected - BUDGET_STEP))}
          style={({ pressed }) => [{ opacity: pressed ? 0.75 : 1, padding: tokens.spacing.sm, borderRadius: tokens.radii.md }]}
        >
          <Text style={{ color: tokens.colors.text, fontWeight: '900', fontSize: 22 }}>-</Text>
        </Pressable>
        <Pressable
          onPress={() => onChange(Math.min(BUDGET_MAX, selected + BUDGET_STEP))}
          style={({ pressed }) => [{ opacity: pressed ? 0.75 : 1, padding: tokens.spacing.sm, borderRadius: tokens.radii.md }]}
        >
          <Text style={{ color: tokens.colors.text, fontWeight: '900', fontSize: 22 }}>+</Text>
        </Pressable>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: tokens.spacing.lg }}>
        {options.map((opt) => {
          const isSelected = opt === selected;
          return (
            <Pressable key={opt} onPress={() => onChange(opt)} style={{ marginRight: tokens.spacing.sm }}>
              <View
                style={{
                  paddingHorizontal: tokens.spacing.xl,
                  paddingVertical: 12,
                  borderRadius: tokens.radii.full,
                  borderWidth: 1,
                  borderColor: isSelected ? tokens.colors.primary : tokens.colors.border,
                  backgroundColor: isSelected ? 'rgba(59, 130, 246, 0.15)' : tokens.colors.surface2,
                }}
              >
                <Text style={{ color: isSelected ? tokens.colors.text : tokens.colors.mutedText, fontWeight: '700', fontSize: tokens.typography.label.fontSize }}>
                  {formatBudget(opt).replace('$', '')}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

