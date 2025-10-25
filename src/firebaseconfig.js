
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyAV14B_JJMkOxZFfZMlbqd8iKivDv-vig8",
  authDomain: "swapnil-login.firebaseapp.com",
  projectId: "swapnil-login",
  storageBucket: "swapnil-login.firebasestorage.app",
  messagingSenderId: "110327791733",
  appId: "1:110327791733:web:dd38c59484621117cd383c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default firebaseConfig