// src/firebaseConfig.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyDnqaf5pE-ngNwFdf1aSuKaDXUTvfpCjGg",
  authDomain: "aebepolicyhub.firebaseapp.com",
  databaseURL: "https://aebepolicyhub-default-rtdb.firebaseio.com",
  projectId: "aebepolicyhub",
  storageBucket: "aebepolicyhub.firebasestorage.app",
  messagingSenderId: "170379992980",
  appId: "1:170379992980:web:c9f78823a75a615306f981",
  measurementId: "G-HN3HJGKYH1"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);