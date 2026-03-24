export type ItineraryActivity = {
  time: string;
  title: string;
  description: string;
};

export type ItineraryDay = {
  dayLabel: string; // "Day 1" etc
  activities: ItineraryActivity[];
};

export type Itinerary = {
  city: string;
  budget: number;
  days: ItineraryDay[];
};

