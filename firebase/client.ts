import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAFcTPolq9dziqCKFgUu0gCGgGopHocfX4",
  authDomain: "interview-prep-e2b3d.firebaseapp.com",
  projectId: "interview-prep-e2b3d",
  storageBucket: "interview-prep-e2b3d.firebasestorage.app",
  messagingSenderId: "205434023772",
  appId: "1:205434023772:web:4d51e705b25728310a1b99",
  measurementId: "G-75HW87QN6R",
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
