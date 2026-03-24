<<<<<<< HEAD
# App Flow

## Stages
- onboard
- setup
- cityPoll
- budgetPoll
- generating
- itinerary

## Logic
- User completes onboarding
- User creates trip and adds members
- Each member votes on every city
- App computes winning city
- Each member sets budget
- App computes average budget
- App generates itinerary
- App shows itinerary

## Rules
- Votes must be isolated by memberId
- No stage advances until all required members finish
=======
# App Flow

## Stages
- onboard
- setup
- cityPoll
- budgetPoll
- generating
- itinerary

## Logic
- User completes onboarding
- User creates trip and adds members
- Each member votes on every city
- App computes winning city
- Each member sets budget
- App computes average budget
- App generates itinerary
- App shows itinerary

## Rules
- Votes must be isolated by memberId
- No stage advances until all required members finish
>>>>>>> d4065584fdddfe89ce5751ca5b4d49a925609bf0
- Tie-breaking for city winner follows the cities array order