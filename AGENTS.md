<<<<<<< HEAD
# Voyara Agent Rules

You are building Voyara, a mobile-first group travel planning app.

Core flow:
Onboarding -> Setup -> Add Members -> City Vote -> Budget Vote -> Generating -> Itinerary

Hard rules:
- Keep the app faithful to the PRD
- Mobile-first only
- Use Expo React Native + TypeScript
- Keep state logic centralized in Zustand
- Use AsyncStorage persistence
- Do not overengineer
- Do not redesign the product
- Prioritize working flow before polish
- No dummy votes
- Votes must be stored per memberId
- Stage only advances when all required members complete the step

Current focus:
Implement Setup -> Add Members -> City Vote using the existing store.

Important state fields:
- tripName
- startDateISO
- endDateISO
- groupSize
- members
- currentMemberId
- cityVotes
- budgetVotes
- winCity
- avgBudget
- itinerary
- generationId

Implementation notes:
- Add Members must respect groupSize
- Each member has id, name, color, emoji, createdAt
- City Vote must save votes under cityVotes[currentMemberId][cityId]
=======
# Voyara Agent Rules

You are building Voyara, a mobile-first group travel planning app.

Core flow:
Onboarding -> Setup -> Add Members -> City Vote -> Budget Vote -> Generating -> Itinerary

Hard rules:
- Keep the app faithful to the PRD
- Mobile-first only
- Use Expo React Native + TypeScript
- Keep state logic centralized in Zustand
- Use AsyncStorage persistence
- Do not overengineer
- Do not redesign the product
- Prioritize working flow before polish
- No dummy votes
- Votes must be stored per memberId
- Stage only advances when all required members complete the step

Current focus:
Implement Setup -> Add Members -> City Vote using the existing store.

Important state fields:
- tripName
- startDateISO
- endDateISO
- groupSize
- members
- currentMemberId
- cityVotes
- budgetVotes
- winCity
- avgBudget
- itinerary
- generationId

Implementation notes:
- Add Members must respect groupSize
- Each member has id, name, color, emoji, createdAt
- City Vote must save votes under cityVotes[currentMemberId][cityId]
>>>>>>> d4065584fdddfe89ce5751ca5b4d49a925609bf0
- Advance to BUDGET_VOTE only when all members voted all cities