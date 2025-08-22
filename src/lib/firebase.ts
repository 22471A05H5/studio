// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  "projectId": "ats-resume-optimizer-amulu",
  "appId": "1:969163285824:web:f481c0a7ac970c5c8a06a5",
  "storageBucket": "ats-resume-optimizer-amulu.firebasestorage.app",
  "apiKey": "AIzaSyD2bO1JXVlUeasdkheoa19OubyHTt5zeic",
  "authDomain": "ats-resume-optimizer-amulu.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "969163285824"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
