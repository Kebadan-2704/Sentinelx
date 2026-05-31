import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyCEKhuDICde7cak-u69vHXe0syULykdd54",
  authDomain: "safety-device-47083.firebaseapp.com",
  databaseURL: "https://safety-device-47083-default-rtdb.firebaseio.com",
  projectId: "safety-device-47083",
  storageBucket: "safety-device-47083.firebasestorage.app",
  messagingSenderId: "1036372710586",
  appId: "1:1036372710586:web:f88b75a2807681b8f05e83",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
export default app;
