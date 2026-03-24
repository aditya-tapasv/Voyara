import type { Itinerary } from '../../utils/itinerary/types';

function pickBudgetStyle(budget: number): 'budget' | 'comfort' | 'splurge' {
  if (budget < 1800) return 'budget';
  if (budget < 3200) return 'comfort';
  return 'splurge';
}

export function getItineraryMeta(city: string, budget: number) {
  const style = pickBudgetStyle(budget);

  const vibe =
    style === 'budget'
      ? 'Light on tickets, big on local vibes.'
      : style === 'comfort'
        ? 'A balanced mix of food, sights, and ease.'
        : 'Premium moments, reservations, and the good stuff.';

  const highlights = [
    `Explore the best hidden gems in ${city}`,
    style === 'budget'
      ? 'Street food and lively local markets'
      : style === 'comfort'
        ? 'Highly-rated restaurants and cozy cafes'
        : 'Fine dining and exclusive cultural experiences',
    'Iconic photo opportunities',
    'Relaxing downtime with the group',
  ];

  return { vibe, highlights };
}

export function generateMockItinerary(params: {
  city: string;
  budget: number;
  budgetBreakdown?: { hotel: number; food: number; activity: number };
  groupName?: string;
  memberNames?: string[];
}): Itinerary {
  const { city, budget, budgetBreakdown, groupName, memberNames } = params;
  const style = pickBudgetStyle(budget);

  const vibe =
    style === 'budget'
      ? 'light on tickets, big on local vibes'
      : style === 'comfort'
        ? 'a balanced mix of food, sights, and ease'
        : 'premium moments, reservations, and the good stuff';

  const breakdownLine = budgetBreakdown
    ? `Breakdown: hotel $${budgetBreakdown.hotel}, food $${budgetBreakdown.food}, activities $${budgetBreakdown.activity}.`
    : '';

  const spendLine =
    style === 'budget'
      ? `Estimated per-person spend: about $${budget}. ${breakdownLine}`
      : style === 'comfort'
        ? `Estimated per-person spend: around $${budget} (comfortable pace). ${breakdownLine}`
        : `Estimated per-person spend: $${budget}+ (splurge-friendly itinerary). ${breakdownLine}`;

  const namesLine = memberNames?.length
    ? `For ${memberNames.slice(0, 3).join(', ')}${memberNames.length > 3 ? ' and team' : ''}.`
    : groupName
      ? `For ${groupName}.`
      : '';

  const dayTemplates: Array<{ dayLabel: string; activities: Array<[string, string]> }> = [
    {
      dayLabel: 'Day 1',
      activities: [
        ['09:00', `Kick off with a neighborhood walk in ${city} (${vibe}).`],
        ['12:30', 'Lunch at a local spot + quick market stop.'],
        ['17:00', 'Golden hour viewpoints and photos.'],
      ],
    },
    {
      dayLabel: 'Day 2',
      activities: [
        ['10:00', `Signature attraction of ${city} (tickets as needed).`],
        ['13:30', 'Food crawl with 2-3 bites per stop.'],
        [
          '18:30',
          style === 'splurge'
            ? 'Reservation dinner with a standout premium experience.'
            : 'Dinner with a cozy vibe and optional dessert.',
        ],
      ],
    },
    {
      dayLabel: 'Day 3',
      activities: [
        ['09:30', 'Coffee + slow morning, then a culture round.'],
        ['12:00', 'Park time + casual shopping / souvenirs.'],
        ['16:30', 'Wrap-up: group activity + best-of recap.'],
      ],
    },
  ];

  return {
    city,
    budget,
    days: dayTemplates.map((day) => ({
      dayLabel: day.dayLabel,
      activities: day.activities.map(([time, text]) => ({
        time,
        title: text.split(' ').slice(0, 2).join(' '),
        description: `${text} ${namesLine ? `${namesLine} ` : ''}${spendLine}`,
      })),
    })),
  };
}
