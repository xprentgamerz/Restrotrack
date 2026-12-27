# RestroTrack setup
1. Firebase console: enable Authentication (Email/Password) and create a Firestore database.
2. For each person, add an Auth user `staffid@restrotrack.app` with a 6-digit PIN as password.
3. Add `users/{that user's UID}`: name (string), role (owner|manager|shift|waiter|chef), outletId (string), active (boolean true). Set active false to remove access.
4. Add `outlets/{outletId}` with name (string), e.g. DEL01.
5. Run: `npm install && npm run build && npx firebase-tools login && npx firebase-tools deploy --project restrotrack-cdtv`
Test every role with dummy data before real use.
