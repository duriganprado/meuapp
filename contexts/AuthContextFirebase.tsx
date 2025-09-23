/*
  AuthContextFirebase.tsx
  -----------------------
  Template para integrar Firebase Authentication (email/senha) mais tarde.

  Como usar (resumo):
  1) Instale o Firebase: `npm install firebase` (ou `yarn add firebase`).
  2) Substitua o conteúdo comentado abaixo pelo código real (procure por "-- UNCOMMENT FOR FIREBASE --").
  3) Adicione suas credenciais no objeto firebaseConfig (ou use variáveis de ambiente).
  4) No `app/_layout.tsx` troque `AuthProvider` (mock) pelo `AuthProvider` deste arquivo.

  Observação importante: este arquivo foi deixado como template seguro (sem imports diretos do pacote
  `firebase`) para não quebrar a build antes de você instalar/configurar o Firebase. Ele contém um
  snippet completo e comentado com a implementação modular (v9+) do Firebase que seu amigo pode
  colar quando estiver pronto.
*/

import React, { createContext, useContext, useEffect, useState } from 'react';
import { log } from '@/utils/logger';

// Try to import Firebase only when available (defensive). This keeps the file safe
// to import before the developer configures Firebase. We use dynamic require to
// avoid bundling firebase if it's not installed yet.
let firebaseAvailable: boolean = false;
let firebaseAuth: any = null;
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires, @typescript-eslint/no-require-imports
  const firebase = require('firebase/app');
  // eslint-disable-next-line @typescript-eslint/no-var-requires, @typescript-eslint/no-require-imports
  require('firebase/auth');
  firebaseAvailable = true;
  // We'll lazy initialize auth later when needed
} catch (e) {
  firebaseAvailable = false;
}

// Tipos esperados (compatível com AuthContextMock)
export interface MockUser {
  uid: string;
  email: string;
  displayName?: string;
  emailVerified?: boolean;
}

export interface AuthContextData {
  user: MockUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name?: string) => Promise<void>;
  logout: () => Promise<void>;
  suppressAutoRedirect?: boolean;
}

interface AuthProviderProps {
  children: React.ReactNode;
}

// -----------------------------------------------------------------------------
// PROVIDER PLACEHOLDER (SAFELY ACTIVE) - não requer firebase instalado
// -----------------------------------------------------------------------------
// Este provider NÃO implementa autenticação. Ele é apenas um wrapper simples
// que permite ao app continuar compilando e fornece instruções ao desenvolvedor
// sobre como ativar o template real do Firebase.
// -----------------------------------------------------------------------------

const PlaceholderContext = createContext<AuthContextData | null>(null);

// Helper to read firebase config from env with EXPO_PUBLIC_* fallback
function getFirebaseConfigFromEnv() {
  const env = process.env as any;
  const apiKey = env.EXPO_PUBLIC_FIREBASE_API_KEY || env.FIREBASE_API_KEY;
  const authDomain = env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || env.FIREBASE_AUTH_DOMAIN;
  const projectId = env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || env.FIREBASE_PROJECT_ID;
  const storageBucket = env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || env.FIREBASE_STORAGE_BUCKET;
  const messagingSenderId = env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || env.FIREBASE_MESSAGING_SENDER_ID;
  const appId = env.EXPO_PUBLIC_FIREBASE_APP_ID || env.FIREBASE_APP_ID;
  const measurementId = env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID || env.FIREBASE_MEASUREMENT_ID;

  if (!apiKey || !authDomain || !projectId || !storageBucket || !messagingSenderId || !appId) {
    return null;
  }

  return {
    apiKey,
    authDomain,
    projectId,
    storageBucket,
    messagingSenderId,
    appId,
    measurementId,
  };
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<MockUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [suppressAutoRedirect, setSuppressAutoRedirect] = useState(false);

  useEffect(() => {
    // First try to use a local contexts/firebaseConfig.ts if present (friend-provided)
    try {
      // eslint-disable-next-line @typescript-eslint/no-var-requires, @typescript-eslint/no-require-imports
      const cfgModule = require('./firebaseConfig');
      if (cfgModule && cfgModule.auth) {
        firebaseAuth = cfgModule.auth;
        // eslint-disable-next-line @typescript-eslint/no-var-requires, @typescript-eslint/no-require-imports
        const authModule = require('firebase/auth');
        const { onAuthStateChanged, signOut } = authModule;
        // Ensure any previously persisted session is cleared so the app does not
        // auto-login users from previous sessions. We sign out once on init.
        try {
          // signOut may be async; call and ignore errors
          // eslint-disable-next-line @typescript-eslint/no-floating-promises
          Promise.resolve(signOut(firebaseAuth)).catch(() => {});
        } catch (e) {
          // ignore
        }

        const unsubscribe = onAuthStateChanged(firebaseAuth, (fbUser: any) => {
          if (!fbUser) setUser(null);
          else
            setUser({
              uid: fbUser.uid,
              email: fbUser.email || '',
              displayName: fbUser.displayName || undefined,
              emailVerified: fbUser.emailVerified || false,
            });
          setLoading(false);
        });
        return () => unsubscribe();
      }
    } catch (e) {
      // no local config file, continue to env-based flow
    }

    const cfg = getFirebaseConfigFromEnv();

    if (!firebaseAvailable) {
      log.warn('AUTH-FIREBASE', 'Firebase package not installed. Falling back to placeholder AuthProvider.');
      setLoading(false);
      return;
    }

    if (!cfg) {
      log.warn('AUTH-FIREBASE', 'Firebase config not found in env or local config. Falling back to placeholder AuthProvider.');
      setLoading(false);
      return;
    }

    // Dynamic import of modular SDK to avoid loading when not configured
    (async () => {
      // eslint-disable-next-line @typescript-eslint/no-var-requires, @typescript-eslint/no-require-imports
      const firebase = require('firebase/app');
      // eslint-disable-next-line @typescript-eslint/no-var-requires, @typescript-eslint/no-require-imports
      const authModule = require('firebase/auth');

      if (!firebase.getApps || !firebase.getApps().length) {
        try {
          firebase.initializeApp(cfg);
        } catch (e) {
          // ignore if already initialized
        }
      }

      firebaseAuth = authModule.getAuth();

      const { onAuthStateChanged, signOut } = authModule;

      // Clear any persisted session on init so the app never auto-logs-in
      // from previous sessions. This enforces explicit login each run.
      try {
        // eslint-disable-next-line @typescript-eslint/no-floating-promises
        Promise.resolve(signOut(firebaseAuth)).catch(() => {});
      } catch (e) {
        // ignore
      }

      const unsubscribe = onAuthStateChanged(firebaseAuth, (fbUser: any) => {
        if (!fbUser) {
          setUser(null);
        } else {
          setUser({
            uid: fbUser.uid,
            email: fbUser.email || '',
            displayName: fbUser.displayName || undefined,
            emailVerified: fbUser.emailVerified || false,
          });
        }
        setLoading(false);
      });

      return () => unsubscribe();
    })();
  }, []);

  const signIn = async (email: string, password: string) => {
    if (!firebaseAvailable || !firebaseAuth) throw new Error('Firebase not configured');
    // eslint-disable-next-line @typescript-eslint/no-var-requires, @typescript-eslint/no-require-imports
    const { signInWithEmailAndPassword } = require('firebase/auth');
    setLoading(true);
    const cred = await signInWithEmailAndPassword(firebaseAuth, email, password);

    // Ensure we have the latest profile (displayName may be set but not
    // present on the returned credential in some environments). Reload the
    // user record then read firebaseAuth.currentUser.
    try {
      // eslint-disable-next-line @typescript-eslint/no-var-requires, @typescript-eslint/no-require-imports
      const authModule = require('firebase/auth');
      const { reload } = authModule;
      const fbUserCandidate = (cred && cred.user) || (firebaseAuth && firebaseAuth.currentUser);
      if (fbUserCandidate && typeof reload === 'function') {
        try {
          // reload may fail if user is null; ignore errors
          // eslint-disable-next-line @typescript-eslint/no-floating-promises
          Promise.resolve(reload(fbUserCandidate)).catch(() => {});
        } catch (e) {
          // ignore
        }
      }

      const fbUser = (firebaseAuth && firebaseAuth.currentUser) || (cred && cred.user);
      if (fbUser) {
        setUser({
          uid: fbUser.uid,
          email: fbUser.email || '',
          displayName: fbUser.displayName || undefined,
          emailVerified: fbUser.emailVerified || false,
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email: string, password: string, name?: string) => {
    if (!firebaseAvailable || !firebaseAuth) throw new Error('Firebase not configured');
    // eslint-disable-next-line @typescript-eslint/no-var-requires, @typescript-eslint/no-require-imports
    const { createUserWithEmailAndPassword, signOut } = require('firebase/auth');
    // Suppress auto-redirects while we create the account and sign the user out
    setSuppressAutoRedirect(true);
    setLoading(true);
    try {
      // Create the user in Firebase. Note: createUserWithEmailAndPassword signs the user in
      // by default, so we immediately sign them out so the app requires an explicit login.
      const cred = await createUserWithEmailAndPassword(firebaseAuth, email, password);

      // If a name was provided, set the Firebase user's displayName to the
      // first name (best UX for greeting). We set it here before signing out
      // so it will be available after the user logs in.
      if (name && name.trim()) {
        try {
          // eslint-disable-next-line @typescript-eslint/no-var-requires, @typescript-eslint/no-require-imports
          const { updateProfile } = require('firebase/auth');
          const firstName = String(name).trim().split(/\s+/)[0];
          // Ensure displayName is written to the user record before signing out
          await updateProfile(cred.user, { displayName: firstName });
        } catch (e) {
          // ignore updateProfile errors but don't proceed to signOut until attempt finishes
        }
      }

      // Sign out immediately to prevent auto-login after registration.
      await signOut(firebaseAuth);

      // Do NOT set the user here - onAuthStateChanged will reflect the signed-out state.
    } finally {
      setLoading(false);
      // Allow redirects again after a short delay to ensure onAuthStateChanged has settled
      setTimeout(() => setSuppressAutoRedirect(false), 500);
    }
  };

  const logout = async () => {
    if (!firebaseAvailable || !firebaseAuth) throw new Error('Firebase not configured');
    // eslint-disable-next-line @typescript-eslint/no-var-requires, @typescript-eslint/no-require-imports
    const { signOut } = require('firebase/auth');
    setLoading(true);
    await signOut(firebaseAuth);
    setUser(null);
    setLoading(false);
  };

  const value: AuthContextData = {
    user,
    loading,
    signIn,
    signUp,
    logout,
    suppressAutoRedirect,
  };

  return <PlaceholderContext.Provider value={value}>{children}</PlaceholderContext.Provider>;
}

export function useAuth(): AuthContextData {
  const ctx = useContext(PlaceholderContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export default AuthProvider;

/* ---------------------------------------------------------------------------
   SNIPPET DO FIREBASE (COPIAR/COLEQUANDO FOR ATIVAR)

// -- UNCOMMENT FOR FIREBASE --

// import { initializeApp, getApps } from 'firebase/app';
// import {
//   getAuth,
//   onAuthStateChanged,
//   signInWithEmailAndPassword,
//   createUserWithEmailAndPassword,
//   signOut,
//   User as FirebaseUser,
// } from 'firebase/auth';
//
// // 1) Forneça suas credenciais aqui (ou carregue de env vars)
// const firebaseConfig = {
//   apiKey: 'YOUR_API_KEY',
//   authDomain: 'YOUR_AUTH_DOMAIN',
//   projectId: 'YOUR_PROJECT_ID',
//   storageBucket: 'YOUR_STORAGE_BUCKET',
//   messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
//   appId: 'YOUR_APP_ID',
// };
//
// // 2) Inicializa o Firebase App (seguro para SSR / hot reload)
// if (!getApps().length) {
//   initializeApp(firebaseConfig);
// }
//
// const auth = getAuth();
//
// const AuthContext = createContext<AuthContextData | null>(null);
//
// function mapFirebaseUser(user: FirebaseUser | null): MockUser | null {
//   if (!user) return null;
//   return {
//     uid: user.uid,
//     email: user.email || '',
//     displayName: user.displayName || undefined,
//     emailVerified: user.emailVerified || false,
//   };
// }
//
// export function FirebaseAuthProvider({ children }: AuthProviderProps) {
//   const [user, setUser] = useState<MockUser | null>(null);
//   const [loading, setLoading] = useState(true);
//
//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, (fbUser) => {
//       setUser(mapFirebaseUser(fbUser));
//       setLoading(false);
//     });
//     return () => unsub();
//   }, []);
//
//   const signIn = async (email: string, password: string) => {
//     setLoading(true);
//     await signInWithEmailAndPassword(auth, email, password);
//     // onAuthStateChanged irá atualizar o user
//     setLoading(false);
//   };
//
//   const signUp = async (email: string, password: string, name?: string) => {
//     setLoading(true);
//     const credential = await createUserWithEmailAndPassword(auth, email, password);
//     // opcional: atualizar displayName via updateProfile
//     // await updateProfile(credential.user, { displayName: name });
//     setUser(mapFirebaseUser(credential.user));
//     setLoading(false);
//   };
//
//   const logout = async () => {
//     setLoading(true);
//     await signOut(auth);
//     setUser(null);
//     setLoading(false);
//   };
//
//   const value: AuthContextData = { user, loading, signIn, signUp, logout };
//
//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// }
//
// export function useAuth() {
//   const ctx = useContext(AuthContext);
//   if (!ctx) throw new Error('useAuth must be used within FirebaseAuthProvider');
//   return ctx;
// }

   DICAS:
   - Instale o Firebase: `npm i firebase`.
   - Use variáveis de ambiente para suas keys (não commitá-las).
   - Substitua o export default do arquivo para o provider Firebase quando ativar.
   - Este snippet usa o SDK modular (v9+).

*/