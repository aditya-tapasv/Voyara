import React, { useMemo } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { BudgetSlider } from '../components/BudgetSlider';
import { GlassCard } from '../components/GlassCard';
import { MemberChip } from '../components/MemberChip';
import { PrimaryButton } from '../components/PrimaryButton';
import { Screen } from '../components/Screen';
import { StageStepper } from '../components/StageStepper';
import { allVotedBudget, memberBudgetDone } from '../state/helpers';
import { useVoyaraStore } from '../state/store';
import { tokens } from '../theme';

export default function BudgetVoteScreen() {
  const {
    stage,
    winCity,
    members,
    budgetVotes,
    currentMemberId,
    setCurrentMemberId,
    setBudgetVote,
    tryAdvanceFromBudgetVote,
  } = useVoyaraStore();

  const currentVoterId = currentMemberId ?? members[0]?.id ?? null;
  const currentVoter = useMemo(
    () => members.find((member) => member.id === currentVoterId) ?? null,
    [currentVoterId, members]
  );
  const memberDone = currentVoterId ? memberBudgetDone(currentVoterId, budgetVotes) : false;
  const allDone = members.length >= 2 && allVotedBudget(members.map((member) => member.id), budgetVotes);

  const hotel = currentVoterId ? budgetVotes[currentVoterId]?.hotel ?? null : null;
  const food = currentVoterId ? budgetVotes[currentVoterId]?.food ?? null : null;
  const activity = currentVoterId ? budgetVotes[currentVoterId]?.activity ?? null : null;

  const groupDoneCount = members.filter((member) => memberBudgetDone(member.id, budgetVotes)).length;
  const currentMemberVotesCount = [hotel, food, activity].filter((value) => value !== null).length;

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ padding: tokens.spacing.lg, flexGrow: 1 }}>
        <StageStepper stage={stage} />

        <View style={{ marginBottom: tokens.spacing.xl, marginTop: tokens.spacing.md }}>
          <Text style={{ color: tokens.colors.text, fontSize: 34, fontWeight: '900', letterSpacing: -1 }}>
            Budget voting
          </Text>
          <View
            style={{
              backgroundColor: 'rgba(59, 130, 246, 0.15)',
              alignSelf: 'flex-start',
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 100,
              marginTop: 12,
              borderWidth: 1,
              borderColor: 'rgba(59, 130, 246, 0.3)',
            }}
          >
            <Text style={{ color: tokens.colors.primary, fontSize: 13, fontWeight: '800' }}>
              {winCity ? `Selected city: ${winCity} | ` : ''}
              {currentVoter ? currentVoter.name : 'Pick a voter'}
            </Text>
          </View>
        </View>

        <View style={{ flex: 1 }}>
          <GlassCard style={{ marginBottom: tokens.spacing.lg }}>
            <Text
              style={{
                color: tokens.colors.mutedText,
                fontSize: tokens.typography.label.fontSize,
                fontWeight: '800',
                marginBottom: tokens.spacing.sm,
              }}
            >
              Select voter
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: tokens.spacing.sm }}
            >
              {members.map((member) => {
                const selected = member.id === currentVoterId;
                return (
                  <View key={member.id} style={{ marginRight: tokens.spacing.sm }}>
                    <MemberChip member={member} selected={selected} onPress={() => setCurrentMemberId(member.id)} />
                  </View>
                );
              })}
            </ScrollView>
          </GlassCard>

          <GlassCard style={{ marginBottom: tokens.spacing.lg }}>
            <Text
              style={{
                color: tokens.colors.mutedText,
                fontSize: tokens.typography.label.fontSize,
                fontWeight: '800',
                marginBottom: tokens.spacing.sm,
              }}
            >
              {`Group Progress: ${groupDoneCount} / ${members.length} finished`}
            </Text>
            <Text
              style={{
                color: tokens.colors.mutedText,
                fontSize: tokens.typography.label.fontSize,
                fontWeight: '800',
                marginBottom: tokens.spacing.lg,
              }}
            >
              {`Voting ${currentMemberVotesCount} / 3 categories`}
            </Text>

            <View style={{ marginBottom: tokens.spacing.lg }}>
              <Text style={{ color: tokens.colors.text, fontWeight: '800', marginBottom: tokens.spacing.sm }}>
                Hotel{' '}
                {hotel === null ? (
                  <Text style={{ color: 'rgba(255,107,107,0.85)', fontWeight: '600' }}>(Required)</Text>
                ) : null}
              </Text>
              <BudgetSlider
                value={hotel}
                onChange={(next) =>
                  currentVoterId && setBudgetVote({ memberId: currentVoterId, category: 'hotel', budget: next })
                }
              />
            </View>

            <View style={{ marginBottom: tokens.spacing.lg }}>
              <Text style={{ color: tokens.colors.text, fontWeight: '800', marginBottom: tokens.spacing.sm }}>
                Food{' '}
                {food === null ? (
                  <Text style={{ color: 'rgba(255,107,107,0.85)', fontWeight: '600' }}>(Required)</Text>
                ) : null}
              </Text>
              <BudgetSlider
                value={food}
                onChange={(next) =>
                  currentVoterId && setBudgetVote({ memberId: currentVoterId, category: 'food', budget: next })
                }
              />
            </View>

            <View style={{ marginBottom: tokens.spacing.sm }}>
              <Text style={{ color: tokens.colors.text, fontWeight: '800', marginBottom: tokens.spacing.sm }}>
                Activities{' '}
                {activity === null ? (
                  <Text style={{ color: 'rgba(255,107,107,0.85)', fontWeight: '600' }}>(Required)</Text>
                ) : null}
              </Text>
              <BudgetSlider
                value={activity}
                onChange={(next) =>
                  currentVoterId && setBudgetVote({ memberId: currentVoterId, category: 'activity', budget: next })
                }
              />
            </View>
          </GlassCard>

          <View style={{ marginTop: 'auto', paddingBottom: tokens.spacing.xl, paddingTop: tokens.spacing.md }}>
            <PrimaryButton
              title={memberDone ? 'Submit this member budgets' : 'Answer hotel, food, and activities'}
              disabled={!memberDone || !currentVoterId}
              onPress={() => {
                if (!currentVoterId) return;

                const nextMember = members.find(
                  (member) => member.id !== currentVoterId && !memberBudgetDone(member.id, budgetVotes)
                );

                if (nextMember) {
                  setCurrentMemberId(nextMember.id);
                  return;
                }

                tryAdvanceFromBudgetVote();
              }}
            />

            <View style={{ height: tokens.spacing.lg }} />

            <PrimaryButton
              title={allDone ? 'Generate itinerary' : 'Waiting for all members'}
              disabled={!allDone}
              onPress={() => {
                tryAdvanceFromBudgetVote();
              }}
            />

            {!allDone ? (
              <Text
                style={{
                  color: tokens.colors.mutedText,
                  fontWeight: '700',
                  marginTop: tokens.spacing.sm,
                  textAlign: 'center',
                }}
              >
                Everyone must set hotel, food, and activities before generating.
              </Text>
            ) : null}
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}
