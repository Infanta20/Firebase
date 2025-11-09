// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC7LZHjY_FgzAznoiYWEKhXm-_ctjuzg2w",
  authDomain: "learnfirebase-42238.firebaseapp.com",
  projectId: "learnfirebase-42238",
  storageBucket: "learnfirebase-42238.firebasestorage.app",
  messagingSenderId: "274094589094",
  appId: "1:274094589094:web:e6ed0842236857db36a067",
  measurementId: "G-ZSQY73KBH7"
};

// Initialize Firebase

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
// const analytics = getAnalytics(app);


// <-- named export
export { auth };