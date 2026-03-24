import React, { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer, DefaultTheme, createNavigationContainerRef } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { tokens } from '../theme';
import { useVoyaraStore } from '../state/store';
import OnboardingScreen from '../screens/OnboardingScreen';
import SetupScreen from '../screens/SetupScreen';
import AddMembersScreen from '../screens/AddMembersScreen';
import CityVoteScreen from '../screens/CityVoteScreen';
import BudgetVoteScreen from '../screens/BudgetVoteScreen';
import GeneratingScreen from '../screens/GeneratingScreen';
import ItineraryScreen from '../screens/ItineraryScreen';
import ActivityVoteScreen from '../screens/ActivityVoteScreen';
import type { Stage } from '../utils/voyaraConstants';

export type RootStackParamList = {
  Onboarding: undefined;
  Setup: undefined;
  AddMembers: undefined;
  CityVote: undefined;
  BudgetVote: undefined;
  Generating: undefined;
  Itinerary: undefined;
  ActivityVote: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const navigationRef = createNavigationContainerRef<RootStackParamList>();

function stageToRoute(stage: Stage): keyof RootStackParamList {
  switch (stage) {
    case 'ONBOARDING':
      return 'Onboarding';
    case 'SETUP':
      return 'Setup';
    case 'ADD_MEMBERS':
      return 'AddMembers';
    case 'CITY_VOTE':
      return 'CityVote';
    case 'BUDGET_VOTE':
      return 'BudgetVote';
    case 'GENERATING':
      return 'Generating';
    case 'ITINERARY':
      return 'Itinerary';
    default:
      return 'Onboarding';
  }
}

export function RootNavigator() {
  const { stage, hasHydrated } = useVoyaraStore();
  const stageRouteName = stageToRoute(stage ?? 'ONBOARDING');

  useEffect(() => {
    const persistApi = useVoyaraStore.persist;

    if (!persistApi.hasHydrated()) {
      const rehydrateResult = persistApi.rehydrate();
      if (rehydrateResult && typeof rehydrateResult.then === 'function') {
        void rehydrateResult.catch(() => {
          useVoyaraStore.getState().setHasHydrated(true);
        });
      }
    }

    const timeoutId = setTimeout(() => {
      if (!useVoyaraStore.persist.hasHydrated()) {
        useVoyaraStore.getState().setHasHydrated(true);
      }
    }, 1500);

    return () => clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    if (!hasHydrated || !navigationRef.isReady()) {
      return;
    }

    const currentRoute = navigationRef.getCurrentRoute()?.name;
    const isOptionalActivityRoute = currentRoute === 'ActivityVote' && stageRouteName === 'Itinerary';

    if (currentRoute && (currentRoute === stageRouteName || isOptionalActivityRoute)) {
      return;
    }

    navigationRef.reset({
      index: 0,
      routes: [{ name: stageRouteName }],
    });
  }, [hasHydrated, stageRouteName]);

  if (!hasHydrated) {
    return (
      <View style={{ flex: 1, backgroundColor: tokens.colors.background, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color={tokens.colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer
      ref={navigationRef}
      theme={{
        ...DefaultTheme,
        colors: {
          ...DefaultTheme.colors,
          background: tokens.colors.background,
          card: tokens.colors.background,
          text: tokens.colors.text,
          border: tokens.colors.border,
          primary: tokens.colors.primary,
        },
      }}
    >
      <Stack.Navigator initialRouteName={stageRouteName} screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Setup" component={SetupScreen} />
        <Stack.Screen name="AddMembers" component={AddMembersScreen} />
        <Stack.Screen name="CityVote" component={CityVoteScreen} />
        <Stack.Screen name="BudgetVote" component={BudgetVoteScreen} />
        <Stack.Screen name="Generating" component={GeneratingScreen} />
        <Stack.Screen name="Itinerary" component={ItineraryScreen} />
        <Stack.Screen name="ActivityVote" component={ActivityVoteScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

