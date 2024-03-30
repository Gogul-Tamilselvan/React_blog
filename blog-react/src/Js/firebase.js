// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; 

// import { getDatabase } from "firebase/database";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCuD0KRP8GdYnFQ7leVwGPcr2S0z1PcfXk",
  authDomain: "react-blog-50fc7.firebaseapp.com",
  projectId: "react-blog-50fc7",
  storageBucket: "react-blog-50fc7.appspot.com",
  messagingSenderId: "1076453347655",
  appId: "1:1076453347655:web:a330a79f66db59df25fc62"
};

// Initialize Firebase
// eslint-disable-next-line no-unused-vars
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export const db = getFirestore(app);

// Initialize Realtime Database and get a reference to the service
//  const database = getDatabase(app);
export default auth;








