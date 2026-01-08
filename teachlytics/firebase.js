import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCVUr8Lxi1lUXXS6BdgOLQRc-4AdbjgOTM",
  authDomain: "teachlytics-44519.firebaseapp.com",
  projectId: "teachlytics-44519",
  appId: "1:20561840336:web:451c7b18e8cbe8889436d5"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
