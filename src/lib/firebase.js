import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";
import { getMessaging, isSupported } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyChl8d8E0BgiqcQ3hQZeXPxe-FtGK2baEo",
  authDomain: "hospital-complaint-management.firebaseapp.com",
  projectId: "hospital-complaint-management",
  storageBucket: "hospital-complaint-management.firebasestorage.app",
  messagingSenderId: "478596493708",
  appId: "1:478596493708:web:fa28613c5850042d8526a9",
  measurementId: "G-523Q06XLLT"
};

const app = initializeApp(firebaseConfig);
export const db      = getFirestore(app);
export const storage = getStorage(app);
export const auth    = getAuth(app);

export const getMessagingInstance = async () => {
  const supported = await isSupported();
  if (!supported) return null;
  return getMessaging(app);
};
