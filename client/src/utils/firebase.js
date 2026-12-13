
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "notes-with-ai-6002c.firebaseapp.com",
  projectId: "notes-with-ai-6002c",
  storageBucket: "notes-with-ai-6002c.firebasestorage.app",
  messagingSenderId: "38905771752",
  appId: "1:38905771752:web:501c3813059deb97a0bb5d"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app)

const provider = new GoogleAuthProvider()

export {auth , provider}