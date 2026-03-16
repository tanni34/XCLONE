import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyCV23lWMDkHFoHCflWa5gfXvVqslolbi6Y",
  authDomain: "xclone-c33d0.firebaseapp.com",
  projectId: "xclone-c33d0",
  storageBucket: "xclone-c33d0.firebasestorage.app",
  messagingSenderId: "461069994862",
  appId: "1:461069994862:web:23d516e74e9b2a10088f7f"
};


const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export default db;