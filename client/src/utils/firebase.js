
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interview-ai-c1d29.firebaseapp.com",
  projectId: "interview-ai-c1d29",
  storageBucket: "interview-ai-c1d29.firebasestorage.app",
  messagingSenderId: "22193735038",
  appId: "1:22193735038:web:b0fa49eba2ff087b719f2f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export { auth, provider };

// import { initializeApp } from "firebase/app";
// import { getAuth, GoogleAuthProvider } from "firebase/auth";

// const firebaseConfig = {
//   apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
//   authDomain: "interview-ai-c1d29.firebaseapp.com",
//   projectId: "interview-ai-c1d29",
//   storageBucket: "interview-ai-c1d29.firebasestorage.app",
//   messagingSenderId: "22193735038",
//   appId: "1:22193735038:web:b0fa49eba2ff087b719f2f"
// };

// const app = initializeApp(firebaseConfig);
// const auth = getAuth(app);
// const provider = new GoogleAuthProvider();

// export { auth, provider };