import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBX_PjRP_k1C3CdT10nilJpy3QqoJFNyoc",
  authDomain: "exam-project-eac5e.firebaseapp.com",
  projectId: "exam-project-eac5e",
  storageBucket: "exam-project-eac5e.firebasestorage.app",
  messagingSenderId: "89586910754",
  appId: "1:89586910754:web:ecada2021e3539a3196c7b",
  measurementId: "G-DDL4B32Z1H"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);