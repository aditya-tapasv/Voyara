import { generateMockItinerary } from '../../data/mock/mockItinerary';
import type { Itinerary } from '../../utils/itinerary/types';

const GEMINI_MODEL = 'gemini-1.5-flash';

type GenerateArgs = {
  city: string;
  budget: {
    hotel: number;
    food: number;
    activity: number;
  };
};

function buildMockItinerary(city: string, budget: GenerateArgs['budget']): Itinerary {
  return generateMockItinerary({
    city,
    budget: budget.hotel + budget.food + budget.activity,
    budgetBreakdown: budget,
  });
}

export async function generateItinerary({ city, budget }: GenerateArgs): Promise<Itinerary> {
  try {
    const apiKey = globalThis.process?.env?.EXPO_PUBLIC_GEMINI_API_KEY;
    if (!apiKey) {
      return buildMockItinerary(city, budget);
    }

    const prompt = `Generate a 3-day travel itinerary.

City: ${city}
Budget per person:
- Hotel: ${budget.hotel}
- Food: ${budget.food}
- Activities: ${budget.activity}

Return ONLY JSON in this format:
{
  "destination": "",
  "days": [
    {
      "title": "",
      "activities": [
        { "time": "", "title": "", "description": "" }
      ]
    }
  ],
  "budgetSummary": {
    "hotel": number,
    "food": number,
    "activities": number
  }
}`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Gemini API request failed with status ${response.status}`);
    }

    const data = await response.json();
    const textOut = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!textOut) {
      throw new Error('No itinerary text returned from Gemini.');
    }

    const jsonMatch = textOut.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Gemini response did not include a JSON object.');
    }

    const parsed = JSON.parse(jsonMatch[0]);
    if (!Array.isArray(parsed.days) || parsed.days.length === 0) {
      throw new Error('Gemini returned an itinerary without days.');
    }

    return {
      city: typeof parsed.destination === 'string' && parsed.destination.trim() ? parsed.destination : city,
      budget:
        parsed?.budgetSummary &&
        typeof parsed.budgetSummary.hotel === 'number' &&
        typeof parsed.budgetSummary.food === 'number' &&
        typeof parsed.budgetSummary.activities === 'number'
          ? parsed.budgetSummary.hotel + parsed.budgetSummary.food + parsed.budgetSummary.activities
          : budget.hotel + budget.food + budget.activity,
      days: parsed.days.map((day: any, index: number) => ({
        dayLabel: typeof day?.title === 'string' && day.title.trim() ? day.title : `Day ${index + 1}`,
        activities: Array.isArray(day?.activities)
          ? day.activities.map((activity: any) => ({
              time: typeof activity?.time === 'string' && activity.time.trim() ? activity.time : '10:00',
              title: typeof activity?.title === 'string' && activity.title.trim() ? activity.title : 'Activity',
              description:
                typeof activity?.description === 'string' && activity.description.trim()
                  ? activity.description
                  : 'Enjoy the moment.',
            }))
          : [],
      })),
    };
  } catch (error) {
    console.warn('[generateItinerary] Gemini execution failed, falling back to local mock.', error);
    return buildMockItinerary(city, budget);
  }
}
