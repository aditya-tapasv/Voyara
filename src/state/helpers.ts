import { BUDGET_STEP, CITY_OPTIONS, type CityOption } from '../utils/voyaraConstants';

export type MemberId = string;

export type BudgetCategory = 'hotel' | 'food' | 'activity';
export type BudgetBreakdown = Record<BudgetCategory, number>;

export type BudgetVote = Partial<BudgetBreakdown>;
export type BudgetVoteMap = Record<MemberId, BudgetVote>;

export type CityVote = Partial<Record<CityOption, boolean>>;
export type CityVoteMap = Record<MemberId, CityVote>;

export function memberCityDone(memberId: MemberId, cityVotes: CityVoteMap): boolean {
  const member = cityVotes[memberId];
  if (!member) return false;
  return CITY_OPTIONS.every((city) => typeof member[city] === 'boolean');
}

export function memberBudgetDone(memberId: MemberId, budgetVotes: BudgetVoteMap): boolean {
  const member = budgetVotes[memberId];
  if (!member) return false;
  return (
    typeof member.hotel === 'number' &&
    typeof member.food === 'number' &&
    typeof member.activity === 'number'
  );
}

export function allVotedCity(memberIds: MemberId[], cityVotes: CityVoteMap): boolean {
  if (memberIds.length === 0) return false;
  return memberIds.every((memberId) => memberCityDone(memberId, cityVotes));
}

export function allVotedBudget(memberIds: MemberId[], budgetVotes: BudgetVoteMap): boolean {
  if (memberIds.length === 0) return false;
  return memberIds.every((memberId) => memberBudgetDone(memberId, budgetVotes));
}

export function getWinner(cityVotes: CityVoteMap): CityOption | null {
  if (!cityVotes || Object.keys(cityVotes).length === 0) return null;

  const counts: Record<CityOption, number> = {} as any;
  for (const city of CITY_OPTIONS) counts[city] = 0;

  for (const memberId of Object.keys(cityVotes)) {
    const memberVote = cityVotes[memberId];
    if (!memberVote) continue;
    for (const city of CITY_OPTIONS) {
      if (memberVote[city] === true) counts[city] += 1;
    }
  }

  let bestCity: CityOption | null = null;
  let bestCount = -1;
  for (const city of CITY_OPTIONS) {
    const c = counts[city] ?? 0;
    if (c > bestCount) {
      bestCount = c;
      bestCity = city;
    }
  }

  return bestCity;
}

function stepToBudget(v: number): number {
  return Math.round(v / BUDGET_STEP) * BUDGET_STEP;
}

export function getAvgBudget(
  budgetVotes: BudgetVoteMap,
  memberIds: MemberId[]
): BudgetBreakdown | null {
  if (!memberIds.length) return null;

  // Called only after `allVotedBudget`, but keep pure-logic safe anyway.
  const hotelValues: number[] = [];
  const foodValues: number[] = [];
  const activityValues: number[] = [];

  for (const memberId of memberIds) {
    const v = budgetVotes[memberId];
    if (!v) return null;
    const { hotel, food, activity } = v;
    if (typeof hotel !== 'number' || typeof food !== 'number' || typeof activity !== 'number') return null;
    hotelValues.push(hotel);
    foodValues.push(food);
    activityValues.push(activity);
  }

  const avgHotel = stepToBudget(hotelValues.reduce((a, b) => a + b, 0) / memberIds.length);
  const avgFood = stepToBudget(foodValues.reduce((a, b) => a + b, 0) / memberIds.length);
  const avgActivity = stepToBudget(activityValues.reduce((a, b) => a + b, 0) / memberIds.length);

  return {
    hotel: avgHotel,
    food: avgFood,
    activity: avgActivity,
  };
}

