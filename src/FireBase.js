import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBfqDnQDetUcbjg02dsaK82lEovT4_qjdo",
  authDomain: "communityplatform-aa153.firebaseapp.com",
  projectId: "communityplatform-aa153",
  storageBucket: "communityplatform-aa153.firebasestorage.app",
  messagingSenderId: "928625890",
  appId: "1:928625890:web:958c1ee8fd4ba0ce50dabb",
  measurementId: "G-GQQW2BGX9Y"
};


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);