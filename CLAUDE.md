<<<<<<< HEAD
Make the Setup -> Add Members -> City Vote flow fully functional and testable using the current Voyara Zustand store.

Requirements:

1. Setup screen
- saves tripName, startDateISO, endDateISO, and groupSize
- validates required fields before continuing
- continues to ADD_MEMBERS stage

2. Add Members screen
- allows adding members up to groupSize
- displays each member with color and emoji
- allows removing members
- clearly shows how many members are added vs required
- first member should become currentMemberId if not already set
- continue only when tryAdvanceFromAddMembers() succeeds

3. City Vote screen
- shows one city at a time for the currentMemberId
- saves votes under cityVotes[currentMemberId][cityId]
- allows switching active member
- clearly shows progress for current member and overall group progress
- when all members finish all cities, advance to BUDGET_VOTE using tryAdvanceFromCityVote()

Rules:
- do not change the overall architecture
- do not overengineer
- prioritize working logic and stable navigation
- do not focus on polish beyond clear mobile UX
- use the existing store actions wherever possible
- if helper selectors are needed for progress/UI clarity, add small reusable helpers instead of bloating screens

=======
Make the Setup -> Add Members -> City Vote flow fully functional and testable using the current Voyara Zustand store.

Requirements:

1. Setup screen
- saves tripName, startDateISO, endDateISO, and groupSize
- validates required fields before continuing
- continues to ADD_MEMBERS stage

2. Add Members screen
- allows adding members up to groupSize
- displays each member with color and emoji
- allows removing members
- clearly shows how many members are added vs required
- first member should become currentMemberId if not already set
- continue only when tryAdvanceFromAddMembers() succeeds

3. City Vote screen
- shows one city at a time for the currentMemberId
- saves votes under cityVotes[currentMemberId][cityId]
- allows switching active member
- clearly shows progress for current member and overall group progress
- when all members finish all cities, advance to BUDGET_VOTE using tryAdvanceFromCityVote()

Rules:
- do not change the overall architecture
- do not overengineer
- prioritize working logic and stable navigation
- do not focus on polish beyond clear mobile UX
- use the existing store actions wherever possible
- if helper selectors are needed for progress/UI clarity, add small reusable helpers instead of bloating screens

>>>>>>> d4065584fdddfe89ce5751ca5b4d49a925609bf0
Please update only the relevant screens/components and keep the code modular and readable.