import React, { useMemo, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { Screen } from '../components/Screen';
import { GlassCard } from '../components/GlassCard';
import { PrimaryButton } from '../components/PrimaryButton';
import { TextInputField } from '../components/TextInputField';
import { MemberChip } from '../components/MemberChip';
import { tokens } from '../theme';
import { useVoyaraStore } from '../state/store';

export default function AddMembersScreen() {
  const { groupName, groupSize, members, addMember, removeMember, tryAdvanceFromAddMembers } = useVoyaraStore();
  const [newMemberName, setNewMemberName] = useState('');

  const requiredCount = typeof groupSize === 'number' ? groupSize : 2;
  const canStart = members.length >= requiredCount && members.length >= 2;
  const canAddMore = typeof groupSize === 'number' ? members.length < groupSize : true;

  const memberCountText = useMemo(() => {
    if (typeof groupSize === 'number') {
      return `${members.length} / ${groupSize} members added`;
    }
    return `${members.length} member${members.length === 1 ? '' : 's'}`;
  }, [members.length, groupSize]);

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ padding: tokens.spacing.lg, flexGrow: 1 }}>
        <View style={{ marginBottom: tokens.spacing.xl, marginTop: tokens.spacing.md }}>
          <Text style={{ color: tokens.colors.text, fontSize: 34, fontWeight: '900', letterSpacing: -1 }}>
            {groupName ? `${groupName}` : 'Your group'} members
          </Text>
          <Text style={{ color: tokens.colors.mutedText, fontSize: 16, fontWeight: '500', marginTop: tokens.spacing.sm, lineHeight: 24 }}>
            {memberCountText}. Everyone needs to vote for city and budget.
          </Text>
        </View>

        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
          <View style={{ flex: 1 }}>
            <GlassCard style={{ marginBottom: tokens.spacing.lg }}>
              <Text style={{ color: tokens.colors.mutedText, fontSize: tokens.typography.label.fontSize, fontWeight: '800', marginBottom: tokens.spacing.sm }}>
                Current members
              </Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                {members.map((m) => (
                  <View key={m.id} style={{ marginRight: tokens.spacing.sm, marginBottom: tokens.spacing.sm }}>
                    <MemberChip member={m} onPress={() => removeMember(m.id)} />
                  </View>
                ))}
              </View>

              <View style={{ height: tokens.spacing.lg }} />

              <TextInputField 
                label={canAddMore ? "Add a member" : "Member limit reached"} 
                value={newMemberName} 
                onChangeText={setNewMemberName} 
                placeholder="e.g. Sam" 
              />
              <View style={{ height: tokens.spacing.md }} />
              <PrimaryButton
                title="Add member"
                disabled={newMemberName.trim().length < 2 || !canAddMore}
                onPress={() => {
                  addMember(newMemberName);
                  setNewMemberName('');
                }}
              />
            </GlassCard>

            <View style={{ marginTop: 'auto', paddingBottom: tokens.spacing.xl, paddingTop: tokens.spacing.lg }}>
              <PrimaryButton
                title="Start city voting"
                disabled={!canStart}
                onPress={() => {
                  tryAdvanceFromAddMembers();
                }}
              />

              {!canStart ? (
                <Text style={{ color: tokens.colors.mutedText, marginTop: tokens.spacing.sm, fontWeight: '600', textAlign: 'center' }}>
                  {typeof groupSize === 'number' 
                    ? `Add ${groupSize - members.length} more member(s) to start voting.` 
                    : 'Add at least 2 members to start voting.'}
                </Text>
              ) : null}
            </View>
          </View>
        </KeyboardAvoidingView>
      </ScrollView>
    </Screen>
  );
}

