// Auto-generated from friend-provided config. Replace or secure as needed.
import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCme2LR_7onsOT6lUE5ra_MghRtmVur_x4",
  authDomain: "meuapp-20805.firebaseapp.com",
  projectId: "meuapp-20805",
  storageBucket: "meuapp-20805.firebasestorage.app",
  messagingSenderId: "569166115994",
  appId: "1:569166115994:web:dc8668bc16a8d7fec9db23",
  measurementId: "G-FQKFXQ7EFT",
};

if (!getApps().length) {
  initializeApp(firebaseConfig);
}

export const auth = getAuth();
export default { auth };
