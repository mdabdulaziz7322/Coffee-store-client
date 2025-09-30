// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB_1m9kg7ik5FppPuze1LCW8pu2qzJoyu4",
  authDomain: "coffee-store-app-430bc.firebaseapp.com",
  projectId: "coffee-store-app-430bc",
  storageBucket: "coffee-store-app-430bc.firebasestorage.app",
  messagingSenderId: "406752989574",
  appId: "1:406752989574:web:030e2e42f4b800bd259c07"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);