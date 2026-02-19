// 🔥 Firebase Config for KurirTrack

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// ✅ Konfigurasi dari Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyDZ-wjM26guCBcfl1hF80qiH6GPBLxke0w",
  authDomain: "kurirtrack-a7c6c.firebaseapp.com",
  projectId: "kurirtrack-a7c6c",
  storageBucket: "kurirtrack-a7c6c.firebasestorage.app",
  messagingSenderId: "256063323382",
  appId: "1:256063323382:web:4255fa09beae53088640d7",
  measurementId: "G-QEQKBPJWPF"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Export Auth & Firestore (dipakai di login & home)
export const auth = getAuth(app);
export const firestore = getFirestore(app);
