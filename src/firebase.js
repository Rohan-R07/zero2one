import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: 'AIzaSyAqwgMzaNQp7n1lm7WfUpzN6bA470GTYJI',
  authDomain: 'zero2one-sample.firebaseapp.com',
  projectId: 'zero2one-sample',
  storageBucket: 'zero2one-sample.firebasestorage.app',
  messagingSenderId: '737069854734',
  appId: '1:737069854734:web:118d318f434b700f834c5f',
  measurementId: 'G-0ZWC5JEEZS',
};

export const app = initializeApp(firebaseConfig);

export let analytics = null;
if (typeof window !== 'undefined') {
  isSupported()
    .then((supported) => {
      if (supported) {
        analytics = getAnalytics(app);
      }
    })
    .catch(() => {
      // Analytics unavailable (e.g., blocked by browser extension)
    });
}
