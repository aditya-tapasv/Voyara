import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, Text, View, Pressable } from 'react-native';
import { Screen } from '../components/Screen';
import { GlassCard } from '../components/GlassCard';
import { MemberChip } from '../components/MemberChip';
import { PrimaryButton } from '../components/PrimaryButton';
import { tokens } from '../theme';
import { getMockActivities } from '../data/mock/mockActivities';
import { useVoyaraStore } from '../state/store';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';

export default function ActivityVoteScreen() {
  const { winCity, members } = useVoyaraStore();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  
  const activities = useMemo(() => getMockActivities(winCity), [winCity]);
  const [currentMemberId, setCurrentMemberId] = useState<string>(members[0]?.id || '');

  useEffect(() => {
    if (!members.length) {
      setCurrentMemberId('');
      return;
    }
    if (!currentMemberId || !members.some((member) => member.id === currentMemberId)) {
      setCurrentMemberId(members[0].id);
    }
  }, [currentMemberId, members]);
  
  // Isolated state: avoids unnecessarily rewriting the main app's Zustand persistence for a localized flow
  const [votes, setVotes] = useState<Record<string, Record<string, 'yes'|'no'>>>({});

  const handleSetVote = (activityId: string, vote: 'yes'|'no') => {
    setVotes((prev) => ({
      ...prev,
      [currentMemberId]: {
        ...(prev[currentMemberId] || {}),
        [activityId]: vote
      }
    }));
  };

  const memberDone = (memberId: string) => {
    const v = votes[memberId] || {};
    return activities.every((a) => v[a.id]);
  };

  const groupDoneCount = members.filter((m) => memberDone(m.id)).length;
  const allDone = groupDoneCount === members.length && members.length > 0;
  const isCurrentMemberDone = memberDone(currentMemberId);
  const currentVotesCount = Object.keys(votes[currentMemberId] || {}).length;

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ padding: tokens.spacing.lg, flexGrow: 1 }}>
        <View style={{ marginBottom: tokens.spacing.lg }}>
          <Text style={{ color: tokens.colors.text, fontSize: tokens.typography.heading.fontSize, fontWeight: '900' }}>
            Activity Vote
          </Text>
          <Text style={{ color: tokens.colors.mutedText, fontSize: tokens.typography.body.fontSize, fontWeight: '600', marginTop: tokens.spacing.xs }}>
            Vote on what to do in {winCity || 'the city'}
          </Text>
        </View>

        <GlassCard>
          <Text style={{ color: tokens.colors.mutedText, fontSize: tokens.typography.label.fontSize, fontWeight: '800', marginBottom: tokens.spacing.sm }}>
            Select voter
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingBottom: tokens.spacing.sm }}>
            {members.map((m) => (
              <View key={m.id} style={{ marginRight: tokens.spacing.sm }}>
                <MemberChip
                  member={m}
                  selected={m.id === currentMemberId}
                  onPress={() => setCurrentMemberId(m.id)}
                />
              </View>
            ))}
          </ScrollView>

          <View style={{ height: tokens.spacing.md }} />

          <Text style={{ color: tokens.colors.mutedText, fontSize: tokens.typography.label.fontSize, fontWeight: '800', marginBottom: tokens.spacing.sm }}>
            {`Group Progress: ${groupDoneCount} / ${members.length} finished`}
          </Text>
          <Text style={{ color: tokens.colors.mutedText, fontSize: tokens.typography.label.fontSize, fontWeight: '800', marginBottom: tokens.spacing.lg }}>
            {`Voting ${currentVotesCount} / ${activities.length} activities`}
          </Text>

          {activities.map((act) => {
            const currentVote = votes[currentMemberId]?.[act.id];
            
            return (
              <View key={act.id} style={{ 
                marginBottom: tokens.spacing.md, 
                padding: tokens.spacing.md,
                backgroundColor: tokens.colors.surface2,
                borderRadius: tokens.radii.md,
                borderWidth: 1,
                borderColor: tokens.colors.border
              }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                  <Text style={{ color: tokens.colors.text, fontWeight: '800', fontSize: 16 }}>{act.title}</Text>
                  <Text style={{ color: tokens.colors.primary, fontWeight: '800' }}>${act.cost}</Text>
                </View>
                <Text style={{ color: tokens.colors.mutedText, fontWeight: '600', marginBottom: tokens.spacing.md }}>{act.desc}</Text>
                
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Pressable 
                    onPress={() => handleSetVote(act.id, 'yes')}
                    style={({ pressed }) => [{ 
                      width: '48%',
                      paddingVertical: 12, 
                      borderRadius: tokens.radii.full, 
                      backgroundColor: currentVote === 'yes' ? 'rgba(16, 185, 129, 0.15)' : 'transparent',
                      borderWidth: 1,
                      borderColor: currentVote === 'yes' ? tokens.colors.success : tokens.colors.border,
                      alignItems: 'center',
                      opacity: pressed ? 0.7 : 1
                    }]}>
                    <Text style={{ color: currentVote === 'yes' ? tokens.colors.success : tokens.colors.text, fontWeight: '700' }}>Yes</Text>
                  </Pressable>
                  <Pressable 
                    onPress={() => handleSetVote(act.id, 'no')}
                    style={({ pressed }) => [{ 
                      width: '48%',
                      paddingVertical: 12, 
                      borderRadius: tokens.radii.full, 
                      backgroundColor: currentVote === 'no' ? 'rgba(239, 68, 68, 0.10)' : 'transparent',
                      borderWidth: 1,
                      borderColor: currentVote === 'no' ? tokens.colors.error : tokens.colors.border,
                      alignItems: 'center',
                      opacity: pressed ? 0.7 : 1
                    }]}>
                    <Text style={{ color: currentVote === 'no' ? tokens.colors.error : tokens.colors.text, fontWeight: '700' }}>No</Text>
                  </Pressable>
                </View>
              </View>
            );
          })}

          <View style={{ height: tokens.spacing.lg }} />

          {!allDone ? (
            <PrimaryButton
              title={isCurrentMemberDone ? 'Next member' : 'Vote on all activities first'}
              disabled={!isCurrentMemberDone}
              onPress={() => {
                const next = members.find((m) => m.id !== currentMemberId && !memberDone(m.id));
                if (next) {
                  setCurrentMemberId(next.id);
                }
              }}
            />
          ) : (
            <PrimaryButton
              title="Return to Itinerary"
              onPress={() => navigation.goBack()}
            />
          )}
        </GlassCard>
      </ScrollView>
    </Screen>
  );
}
