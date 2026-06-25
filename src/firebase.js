import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDDf7l3_wETM-HFcIVG-TINVWGZoI4I0So",
  authDomain: "school-portal-7db62.firebaseapp.com",
  projectId: "school-portal-7db62",
  storageBucket: "school-portal-7db62.firebasestorage.app",
  messagingSenderId: "740044078270",
  appId: "1:740044078270:web:bd40bf0b701074af0872ef",
  measurementId: "G-DSN628G2WQ"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);