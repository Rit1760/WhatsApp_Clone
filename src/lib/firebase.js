 
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// https://firebase.google.com/docs/web/setup#available-libraries
 
const firebaseConfig = {
  apiKey: "AIzaSyD4Hnv5t-d3eJCPdn8kLbyOErOk1lBAqno",
  authDomain: "whatsapp-dcca8.firebaseapp.com",
  projectId: "whatsapp-dcca8",
  storageBucket: "whatsapp-dcca8.firebasestorage.app",
  messagingSenderId: "64549941366",
  appId: "1:64549941366:web:2e6103ad60e64d2dc4af57"
};
 
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Firestore export karo
export const db = getFirestore(app);