import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Itinerary } from '../utils/itinerary/types';
import { makeId } from '../utils/id';
import { BUDGET_MAX, BUDGET_MIN, BUDGET_STEP, type CityOption, type Stage } from '../utils/voyaraConstants';
import {
  allVotedBudget,
  allVotedCity,
  getAvgBudget,
  getWinner,
  type BudgetBreakdown,
  type BudgetCategory,
  type BudgetVoteMap,
  type CityVoteMap,
  type MemberId,
} from './helpers';

const MEMBER_COLORS = ['#4EA1FF', '#7C5CFF', '#3EE6A8', '#FFCC66', '#FF6B6B', '#6CF0FF'] as const;
const MEMBER_EMOJIS = [
  '\u2708\uFE0F',
  '\uD83C\uDF5C',
  '\uD83C\uDFD6\uFE0F',
  '\uD83C\uDF55',
  '\uD83C\uDF63',
  '\uD83C\uDF92',
  '\uD83C\uDF89',
  '\uD83D\uDDFA\uFE0F',
  '\u2615\uFE0F',
  '\uD83C\uDF19',
] as const;

function pickMemberColor(index: number): string {
  return MEMBER_COLORS[index % MEMBER_COLORS.length];
}

function pickMemberEmoji(index: number): string {
  return MEMBER_EMOJIS[index % MEMBER_EMOJIS.length];
}

export type Member = {
  id: MemberId;
  name: string;
  color: string;
  emoji: string;
  createdAt: number;
};

export type VoyaraState = {
  hasHydrated: boolean;
  stage: Stage;
  groupName: string;
  tripName: string;
  startDateISO: string | null;
  endDateISO: string | null;
  groupSize: number | null;
  members: Member[];
  currentMemberId: MemberId | null;
  cityVotes: CityVoteMap;
  budgetVotes: BudgetVoteMap;
  winCity: CityOption | null;
  avgBudget: BudgetBreakdown | null;
  itinerary: Itinerary | null;
  generationId: string | null;
  setHasHydrated: (value: boolean) => void;
  resetAll: () => Promise<void>;
  initializeOnboarding: (params: { groupName: string; meName: string }) => void;
  updateTripDetails: (params: {
    tripName: string;
    startDateISO: string | null;
    endDateISO: string | null;
    groupSize: number | null;
  }) => void;
  addMember: (name: string) => void;
  removeMember: (memberId: MemberId) => void;
  setCurrentMemberId: (memberId: MemberId | null) => void;
  startAddMembers: () => void;
  startCityVote: () => void;
  tryAdvanceFromAddMembers: () => boolean;
  startBudgetVote: () => void;
  setCityVote: (params: { memberId: MemberId; cityId: CityOption; vote: boolean }) => void;
  tryAdvanceFromCityVote: () => boolean;
  setBudgetVote: (params: { memberId: MemberId; category: BudgetCategory; budget: number }) => void;
  tryAdvanceFromBudgetVote: () => boolean;
  setItinerary: (params: { itinerary: Itinerary; generationId: string }) => void;
};

const PERSIST_KEY = 'voyara_store_v4';
const PERSIST_VERSION = 2;
const VALID_STAGES: Stage[] = [
  'ONBOARDING',
  'SETUP',
  'ADD_MEMBERS',
  'CITY_VOTE',
  'BUDGET_VOTE',
  'GENERATING',
  'ITINERARY',
];

function createEmptyState(hasHydrated: boolean) {
  return {
    hasHydrated,
    stage: 'ONBOARDING' as Stage,
    groupName: '',
    tripName: '',
    startDateISO: null,
    endDateISO: null,
    groupSize: null,
    members: [] as Member[],
    currentMemberId: null as MemberId | null,
    cityVotes: {} as CityVoteMap,
    budgetVotes: {} as BudgetVoteMap,
    winCity: null as CityOption | null,
    avgBudget: null as BudgetBreakdown | null,
    itinerary: null as Itinerary | null,
    generationId: null as string | null,
  };
}

function sanitizePersistedState(state: Partial<VoyaraState> | undefined): Partial<VoyaraState> {
  if (!state) return {};

  const members = Array.isArray(state.members) ? state.members.filter(Boolean) : [];
  const memberIds = new Set(members.map((member) => member.id));

  return {
    ...state,
    hasHydrated: false,
    stage: VALID_STAGES.includes(state.stage as Stage) ? (state.stage as Stage) : 'ONBOARDING',
    members,
    currentMemberId:
      state.currentMemberId && memberIds.has(state.currentMemberId) ? state.currentMemberId : null,
    cityVotes: typeof state.cityVotes === 'object' && state.cityVotes ? state.cityVotes : {},
    budgetVotes: typeof state.budgetVotes === 'object' && state.budgetVotes ? state.budgetVotes : {},
    itinerary: state.itinerary && Array.isArray(state.itinerary.days) ? state.itinerary : null,
  };
}

export const useVoyaraStore = create<VoyaraState>()(
  persist(
    (set, get) => ({
      ...createEmptyState(false),

      setHasHydrated: (value) => set({ hasHydrated: value }),

      initializeOnboarding: ({ groupName, meName }) =>
        set((state) => {
          const shouldInitialize = state.stage === 'ONBOARDING' && state.members.length === 0;
          if (!shouldInitialize) return state;

          const meId = makeId('member');
          return {
            ...state,
            groupName: groupName.trim(),
            members: [
              {
                id: meId,
                name: meName.trim(),
                color: pickMemberColor(0),
                emoji: pickMemberEmoji(0),
                createdAt: Date.now(),
              },
            ],
            stage: 'SETUP',
          };
        }),

      updateTripDetails: ({ tripName, startDateISO, endDateISO, groupSize }) =>
        set((state) => ({
          ...state,
          tripName: tripName.trim(),
          startDateISO,
          endDateISO,
          groupSize,
        })),

      addMember: (name) =>
        set((state) => {
          const trimmed = name.trim();
          if (!trimmed) return state;
          if (state.members.some((member) => member.name.toLowerCase() === trimmed.toLowerCase())) {
            return state;
          }

          if (typeof state.groupSize === 'number' && state.members.length >= state.groupSize) {
            return state;
          }

          return {
            ...state,
            members: [
              ...state.members,
              {
                id: makeId('member'),
                name: trimmed,
                color: pickMemberColor(state.members.length),
                emoji: pickMemberEmoji(state.members.length),
                createdAt: Date.now(),
              },
            ],
          };
        }),

      removeMember: (memberId) =>
        set((state) => {
          const nextMembers = state.members.filter((member) => member.id !== memberId);
          if (nextMembers.length === state.members.length) return state;

          const nextCityVotes: CityVoteMap = { ...state.cityVotes };
          const nextBudgetVotes: BudgetVoteMap = { ...state.budgetVotes };
          delete nextCityVotes[memberId];
          delete nextBudgetVotes[memberId];

          return {
            ...state,
            members: nextMembers,
            cityVotes: nextCityVotes,
            budgetVotes: nextBudgetVotes,
            currentMemberId:
              state.currentMemberId === memberId ? (nextMembers[0]?.id ?? null) : state.currentMemberId,
          };
        }),

      setCurrentMemberId: (memberId) => set({ currentMemberId: memberId }),

      startAddMembers: () =>
        set((state) => ({
          ...state,
          stage: 'ADD_MEMBERS',
        })),

      startCityVote: () =>
        set((state) => ({
          ...state,
          stage: 'CITY_VOTE',
          currentMemberId: state.members[0]?.id ?? null,
          cityVotes: {},
          budgetVotes: {},
          winCity: null,
          avgBudget: null,
          itinerary: null,
          generationId: null,
        })),

      tryAdvanceFromAddMembers: () => {
        const state = get();
        if (state.stage !== 'ADD_MEMBERS') return false;
        if (state.members.length < 2) return false;
        if (typeof state.groupSize === 'number' && state.members.length < state.groupSize) return false;

        set((prev) => ({
          ...prev,
          stage: 'CITY_VOTE',
          currentMemberId: prev.members[0]?.id ?? null,
          cityVotes: {},
          budgetVotes: {},
          winCity: null,
          avgBudget: null,
          itinerary: null,
          generationId: null,
        }));
        return true;
      },

      startBudgetVote: () =>
        set((state) => ({
          ...state,
          stage: 'BUDGET_VOTE',
          currentMemberId: state.members[0]?.id ?? null,
          budgetVotes: {},
          avgBudget: null,
          itinerary: null,
          generationId: null,
        })),

      setCityVote: ({ memberId, cityId, vote }) =>
        set((state) => {
          if (!state.members.some((member) => member.id === memberId)) return state;
          return {
            ...state,
            cityVotes: {
              ...state.cityVotes,
              [memberId]: {
                ...(state.cityVotes[memberId] ?? {}),
                [cityId]: vote,
              },
            },
          };
        }),

      tryAdvanceFromCityVote: () => {
        const state = get();
        if (state.stage !== 'CITY_VOTE') return false;
        if (state.members.length < 2) return false;

        const memberIds = state.members.map((member) => member.id);
        if (!allVotedCity(memberIds, state.cityVotes)) return false;

        const winner = getWinner(state.cityVotes);
        if (!winner) return false;

        set((prev) => ({
          ...prev,
          winCity: winner,
          stage: 'BUDGET_VOTE',
          currentMemberId: prev.members[0]?.id ?? null,
          budgetVotes: {},
          avgBudget: null,
          itinerary: null,
          generationId: null,
        }));

        return true;
      },

      setBudgetVote: ({ memberId, category, budget }) =>
        set((state) => {
          if (!state.members.some((member) => member.id === memberId)) return state;

          const clamped = Math.max(
            BUDGET_MIN,
            Math.min(BUDGET_MAX, Math.round(budget / BUDGET_STEP) * BUDGET_STEP)
          );

          return {
            ...state,
            budgetVotes: {
              ...state.budgetVotes,
              [memberId]: {
                ...(state.budgetVotes[memberId] ?? {}),
                [category]: clamped,
              },
            },
          };
        }),

      tryAdvanceFromBudgetVote: () => {
        const state = get();
        if (state.stage !== 'BUDGET_VOTE') return false;
        if (state.members.length < 2) return false;

        const memberIds = state.members.map((member) => member.id);
        if (!allVotedBudget(memberIds, state.budgetVotes)) return false;

        const avg = getAvgBudget(state.budgetVotes, memberIds);
        if (!avg) return false;

        set((prev) => ({
          ...prev,
          avgBudget: avg,
          stage: 'GENERATING',
          itinerary: null,
          generationId: makeId('gen'),
        }));

        return true;
      },

      setItinerary: ({ itinerary, generationId }) =>
        set((state) => {
          if (state.generationId && state.generationId !== generationId) return state;
          return {
            ...state,
            itinerary,
            stage: 'ITINERARY',
          };
        }),

      resetAll: async () => {
        try {
          await AsyncStorage.removeItem(PERSIST_KEY);
        } catch {
          // best-effort only
        }

        set(() => createEmptyState(get().hasHydrated));
      },
    }),
    {
      name: PERSIST_KEY,
      version: PERSIST_VERSION,
      storage: createJSONStorage(() => AsyncStorage),
      migrate: async (persistedState) => sanitizePersistedState(persistedState as Partial<VoyaraState>),
      merge: (persistedState, currentState) => ({
        ...currentState,
        ...sanitizePersistedState(persistedState as Partial<VoyaraState>),
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
      partialize: (state) => ({
        stage: state.stage,
        groupName: state.groupName,
        tripName: state.tripName,
        startDateISO: state.startDateISO,
        endDateISO: state.endDateISO,
        groupSize: state.groupSize,
        members: state.members,
        currentMemberId: state.currentMemberId,
        cityVotes: state.cityVotes,
        budgetVotes: state.budgetVotes,
        winCity: state.winCity,
        avgBudget: state.avgBudget,
        itinerary: state.itinerary,
        generationId: state.generationId,
      }),
    }
  )
);
