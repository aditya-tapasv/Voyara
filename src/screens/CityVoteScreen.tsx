import React, { useMemo, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Screen } from '../components/Screen';
import { GlassCard } from '../components/GlassCard';
import { MemberChip } from '../components/MemberChip';
import { CityCard } from '../components/CityCard';
import { PrimaryButton } from '../components/PrimaryButton';
import { tokens } from '../theme';
import { StageStepper } from '../components/StageStepper';
import { CITY_OPTIONS, type CityOption } from '../utils/voyaraConstants';
import { useVoyaraStore } from '../state/store';
import { allVotedCity, memberCityDone } from '../state/helpers';

export default function CityVoteScreen() {
  const {
    stage,
    members,
    cityVotes,
    currentMemberId,
    setCurrentMemberId,
    setCityVote,
    tryAdvanceFromCityVote,
  } = useVoyaraStore();

  const [currentCityIndex, setCurrentCityIndex] = useState(0);

  const currentVoterId = currentMemberId ?? members[0]?.id ?? null;
  const currentVoter = useMemo(() => members.find((m) => m.id === currentVoterId) ?? null, [members, currentVoterId]);
  const memberDone = currentVoterId ? memberCityDone(currentVoterId, cityVotes) : false;
  const allDone = members.length >= 2 && allVotedCity(members.map((m) => m.id), cityVotes);

  const groupDoneCount = members.filter((m) => memberCityDone(m.id, cityVotes)).length;
  const memberVotesSetCount = currentVoterId && cityVotes[currentVoterId]
    ? Object.keys(cityVotes[currentVoterId]).filter((k) => typeof cityVotes[currentVoterId]?.[k as CityOption] === 'boolean').length
    : 0;

  function getVoteStatus(cityId: CityOption): 'unset' | 'yes' | 'no' {
    if (!currentVoterId) return 'unset';
    const v = cityVotes[currentVoterId]?.[cityId];
    if (typeof v === 'boolean') return v ? 'yes' : 'no';
    return 'unset';
  }

  function nextVote(cityId: CityOption): boolean {
    const existing = cityVotes[currentVoterId!]?.[cityId];
    if (existing === undefined) return true;
    return existing ? false : true;
  }

  function handleSetMember(id: string) {
    setCurrentMemberId(id);
    setCurrentCityIndex(0);
  }

  const currentCity = CITY_OPTIONS[currentCityIndex];

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ padding: tokens.spacing.lg, flexGrow: 1 }}>
        <StageStepper stage={stage} />

        <View style={{ marginBottom: tokens.spacing.xl, marginTop: tokens.spacing.md }}>
          <Text style={{ color: tokens.colors.text, fontSize: 34, fontWeight: '900', letterSpacing: -1 }}>
            City voting
          </Text>
          <View style={{ backgroundColor: 'rgba(59, 130, 246, 0.15)', alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 100, marginTop: 12, borderWidth: 1, borderColor: 'rgba(59, 130, 246, 0.3)' }}>
            <Text style={{ color: tokens.colors.primary, fontSize: 13, fontWeight: '800' }}>
              {currentVoter ? `Voting as ${currentVoter.name}` : 'Pick a voter'}
            </Text>
          </View>
        </View>

        <View style={{ flex: 1 }}>
          <GlassCard style={{ marginBottom: tokens.spacing.lg }}>
            <Text style={{ color: tokens.colors.mutedText, fontSize: tokens.typography.label.fontSize, fontWeight: '800', marginBottom: tokens.spacing.sm }}>
              Voting as
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingBottom: tokens.spacing.sm }}>
              {members.map((m) => {
                const selected = m.id === currentVoterId;
                return (
                  <View key={m.id} style={{ marginRight: tokens.spacing.sm }}>
                    <MemberChip member={m} selected={selected} onPress={() => handleSetMember(m.id)} />
                  </View>
                );
              })}
            </ScrollView>
          </GlassCard>

          <GlassCard style={{ marginBottom: tokens.spacing.lg, flex: 1, justifyContent: 'center' }}>
            <Text style={{ color: tokens.colors.mutedText, fontSize: tokens.typography.label.fontSize, fontWeight: '800', marginBottom: tokens.spacing.sm }}>
              {`Group Progress: ${groupDoneCount} / ${members.length} finished`}
            </Text>

            <View style={{ alignItems: 'center', marginBottom: tokens.spacing.lg, marginTop: tokens.spacing.md }}>
              <Text style={{ color: tokens.colors.mutedText, fontSize: tokens.typography.label.fontSize, fontWeight: '800', marginBottom: tokens.spacing.sm }}>
                {`Voting ${memberVotesSetCount} / ${CITY_OPTIONS.length} cities (tap to vote)`}
              </Text>
              {currentCity && (
                <View style={{ marginVertical: tokens.spacing.md, transform: [{ scale: 1.1 }] }}>
                  <CityCard
                    key={currentCity}
                    city={currentCity}
                    vote={getVoteStatus(currentCity)}
                    onPress={() => {
                      if (!currentVoterId) return;
                      const next = nextVote(currentCity);
                      if (typeof next !== 'boolean') return;
                      setCityVote({ memberId: currentVoterId, cityId: currentCity, vote: next });
                      
                      if (getVoteStatus(currentCity) === 'unset' && currentCityIndex < CITY_OPTIONS.length - 1) {
                        setTimeout(() => setCurrentCityIndex(c => c + 1), 250);
                      }
                    }}
                  />
                </View>
              )}
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <View style={{ flex: 1, marginRight: 4 }}>
                <PrimaryButton 
                  title="< Prev" 
                  disabled={currentCityIndex === 0} 
                  onPress={() => setCurrentCityIndex(c => c - 1)} 
                />
              </View>
              <View style={{ flex: 1, marginLeft: 4 }}>
                <PrimaryButton 
                  title="Next >" 
                  disabled={currentCityIndex === CITY_OPTIONS.length - 1} 
                  onPress={() => setCurrentCityIndex(c => c + 1)} 
                />
              </View>
            </View>
          </GlassCard>

          <View style={{ marginTop: 'auto', paddingBottom: tokens.spacing.xl, paddingTop: tokens.spacing.md }}>
            <PrimaryButton
              title={memberDone ? 'Submit this member votes' : 'Answer every city to continue'}
              disabled={!memberDone || !currentVoterId}
              onPress={() => {
                if (!currentVoterId) return;
                const nextMem = members.find(
                  (m) => m.id !== currentVoterId && !memberCityDone(m.id, cityVotes)
                );
                if (nextMem) {
                  handleSetMember(nextMem.id);
                  return;
                }
                tryAdvanceFromCityVote();
              }}
            />

            <View style={{ height: tokens.spacing.lg }} />

            <PrimaryButton
              title={allDone ? 'Continue to budget voting' : 'Waiting for all members'}
              disabled={!allDone}
              onPress={() => {
                tryAdvanceFromCityVote();
              }}
            />

            {!allDone ? (
              <Text style={{ color: tokens.colors.mutedText, fontWeight: '700', marginTop: tokens.spacing.sm, textAlign: 'center' }}>
                Everyone must vote on every city before continuing.
              </Text>
            ) : null}
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}

