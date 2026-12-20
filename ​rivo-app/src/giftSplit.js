import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAZoTEmbZuOaUm6t1sj8Ey599DdrclYX5E",
  authDomain: "rivo-a31c6.firebaseapp.com",
  projectId: "rivo-a31c6",
  storageBucket: "rivo-a31c6.firebasestorage.app",
  messagingSenderId: "665318718112",
  appId: "1:665318718112:web:153cc87091dc87e9f327c5",
  measurementId: "G-RY0MRNTD5B"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export const analyticsPromise =
  typeof window !== "undefined"
    ? isSupported().then((ok) => (ok ? getAnalytics(app) : null))
    : Promise.resolve(null);
