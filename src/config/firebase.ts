
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
// 1. Impor fungsi App Check
import { getAppCheck, initializeAppCheck, ReCaptchaV3Provider, CustomProvider } from 'firebase/app-check';
import { Platform } from 'react-native';
import Constants from 'expo-constants';

// Konfigurasi Firebase dari app.json atau app.config.js
const firebaseConfig = {
  apiKey: Constants.expoConfig.extra.apiKey,
  authDomain: Constants.expoConfig.extra.authDomain,
  projectId: Constants.expoConfig.extra.projectId,
  storageBucket: Constants.expoConfig.extra.storageBucket,
  messagingSenderId: Constants.expoConfig.extra.messagingSenderId,
  appId: Constants.expoConfig.extra.appId,
};

// Inisialisasi Firebase
let app;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

// 2. Inisialisasi App Check
try {
  if (__DEV__) {
    // Mode development
    console.log('App Check is running in debug mode.');
    // Ganti token ini dengan token debug Anda dari konsol Firebase
    // Pergi ke Project Settings > App Check > Apps > Your App > SafetyNet/Play Integrity
    // Klik "Manage debug tokens" dan "Add debug token"
    const debugToken = 'MASUKKAN_TOKEN_DEBUG_ANDA_DI_SINI';
    initializeAppCheck(app, {
      provider: new CustomProvider({
        getToken: () => Promise.resolve(debugToken)
      }),
      isTokenAutoRefreshEnabled: true
    });
  } else {
    // Mode produksi
    console.log('App Check is running in production mode.');
    // Provider default untuk web/production adalah ReCaptchaV3Provider
    // Untuk native, kita akan menggunakan PlayIntegrityProvider atau DeviceCheckProvider
    // Namun, dalam konteks Expo Go, kita tidak bisa langsung menggunakan Play Integrity
    // Kita harus mengandalkan provider yang didukung di lingkungan Expo
    initializeAppCheck(app, {
      provider: new ReCaptchaV3Provider('YOUR_RECAPTCHA_V3_SITE_KEY'), // Ganti dengan kunci reCAPTCHA v3 Anda
      isTokenAutoRefreshEnabled: true
    });
  }
} catch (error) {
  console.error("Failed to initialize App Check:", error);
}


// Inisialisasi layanan lainnya
export const auth = getAuth(app);
export const db = getFirestore(app);
export const appCheckInstance = getAppCheck(app);
