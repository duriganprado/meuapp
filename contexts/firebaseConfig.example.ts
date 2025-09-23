/*
  firebaseConfig.example.ts
  -------------------------
  Template seguro e comentado para inicializar o Firebase (modular SDK v9+).

  INSTRUÇÕES RÁPIDAS
  1) Instale o Firebase: npm install firebase
  2) Copie este arquivo para `contexts/firebaseConfig.ts` (remova a extensão .example)
  3) Preencha as variáveis de ambiente conforme `.env.example` (ou substitua direto)
  4) Importe `auth`, `db` e/ou `rtdb` em outros arquivos (ex.: AuthContextFirebase.tsx)

  NOTA DE SEGURANÇA
  - Use variáveis de ambiente (não commit) para as credenciais da sua aplicação
  - Em Expo Web, use variáveis que comecem com EXPO_PUBLIC_ para serem expostas ao client

*/

// -- EXEMPLO (descomente após instalar firebase e criar `contexts/firebaseConfig.ts`) --

// import { initializeApp } from 'firebase/app';
// import { getAuth } from 'firebase/auth';
// import { getFirestore } from 'firebase/firestore';
// import { getDatabase } from 'firebase/database';
//
// // Para segurança e flexibilidade, carregue das variáveis de ambiente
// // Em Expo Web prefira EXPO_PUBLIC_ prefix (expo will inject them at build time)
// const firebaseConfig = {
//   apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || process.env.FIREBASE_API_KEY,
//   authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || process.env.FIREBASE_AUTH_DOMAIN,
//   projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID,
//   storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || process.env.FIREBASE_STORAGE_BUCKET,
//   messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || process.env.FIREBASE_MESSAGING_SENDER_ID,
//   appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || process.env.FIREBASE_APP_ID,
//   measurementId: process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID || process.env.FIREBASE_MEASUREMENT_ID,
// };
//
// // Inicializa o app (protegendo contra múltiplas inicializações em hot-reload)
// import { getApps } from 'firebase/app';
// if (!getApps().length) {
//   initializeApp(firebaseConfig);
// }
//
// // Exports úteis
// export const auth = getAuth();
// export const db = getFirestore();
// export const rtdb = getDatabase();
// export default { auth, db, rtdb };

// ---------------------------------------------------------------------------------
// Exemplo de uso (AuthContextFirebase):
// import { auth } from './firebaseConfig';
// then use Firebase auth methods: signInWithEmailAndPassword(auth, ...)
// ---------------------------------------------------------------------------------
