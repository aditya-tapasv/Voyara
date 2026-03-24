export const MOCK_ACTIVITIES: Record<string, { id: string; title: string; desc: string; cost: number }[]> = {
  Paris: [
    { id: 'p1', title: 'Louvre Museum', desc: 'World famous art museum', cost: 20 },
    { id: 'p2', title: 'Seine River Cruise', desc: 'Beautiful views of Paris', cost: 15 },
    { id: 'p3', title: 'Eiffel Tower Summit', desc: 'Top floor access', cost: 30 },
    { id: 'p4', title: 'Wine Tasting', desc: 'Local cheese and wine', cost: 45 },
    { id: 'p5', title: 'Catacombs Tour', desc: 'Underground ossuaries', cost: 25 },
  ],
  Tokyo: [
    { id: 't1', title: 'Tsukiji Market Tour', desc: 'Fresh seafood tasting', cost: 25 },
    { id: 't2', title: 'TeamLab Planets', desc: 'Immersive digital art', cost: 35 },
    { id: 't3', title: 'Akihabara Arcade', desc: 'Retro gaming & maid cafe', cost: 20 },
    { id: 't4', title: 'Sushi Making Class', desc: 'Learn from a local chef', cost: 45 },
    { id: 't5', title: 'Shibuya Sky', desc: 'Panoramic city views', cost: 15 },
  ],
};

export const MOCK_ACTIVITIES_DEFAULT = [
  { id: 'd1', title: 'City Walking Tour', desc: 'Guided local tour', cost: 15 },
  { id: 'd2', title: 'Local Food Market', desc: 'Taste regional specialties', cost: 20 },
  { id: 'd3', title: 'Museum Pass', desc: 'Access to top museums', cost: 30 },
  { id: 'd4', title: 'Sunset Viewpoint', desc: 'Best views in the city', cost: 10 },
  { id: 'd5', title: 'Historical Landmark', desc: 'Audio guided tour', cost: 25 },
];

export function getMockActivities(city: string | null) {
  if (city && MOCK_ACTIVITIES[city]) {
    return MOCK_ACTIVITIES[city];
  }
  return MOCK_ACTIVITIES_DEFAULT;
}
