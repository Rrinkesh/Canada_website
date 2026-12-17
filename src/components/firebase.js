// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app"
import { getFirestore } from "firebase/firestore"

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAYx0UNTDdUWPMSHymJ2mdRVmd4cLqp4J8",
  authDomain: "blog-843c9.firebaseapp.com",
  projectId: "blog-843c9",
  storageBucket: "blog-843c9.firebasestorage.app",
  messagingSenderId: "1096394653003",
  appId: "1:1096394653003:web:943d4e1973c868fad93cce",
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Firestore
export const db = getFirestore(app)

export default app
