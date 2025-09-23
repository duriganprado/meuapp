Firebase integration template

Steps to enable Firebase Authentication (email/password):

1) Install Firebase:
   npm install firebase

2) Create a `contexts/firebaseConfig.ts` file using `contexts/firebaseConfig.example.ts` as base.
   - Fill the values with your Firebase credentials or use environment variables (.env)
   - For Expo web use `EXPO_PUBLIC_` prefixed variables for client-exposed values.

3) Open `contexts/AuthContextFirebase.tsx` and find the commented block labeled
   `-- UNCOMMENT FOR FIREBASE --`. Uncomment and wire `auth` imported from `contexts/firebaseConfig.ts`.

4) Replace the app provider (in `app/_layout.tsx`) to use the Firebase provider instead of the mock/placeholder.
   Example:
     // import { AuthProvider as FirebaseAuthProvider } from '@/contexts/AuthContextFirebase';
     // // then wrap the app with <FirebaseAuthProvider>

5) Secure your keys and don't commit production credentials. Use .env and CI secret vars.

Notes:
- The template in `AuthContextFirebase.tsx` uses the modular Firebase SDK (v9+).
- If you need Firestore or Realtime DB examples, copy the exports from `contexts/firebaseConfig.example.ts`.
