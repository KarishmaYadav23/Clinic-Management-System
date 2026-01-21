// Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA3pgTlQjY2S0xJXikZfrpC2LzRnpDrv6k",
  authDomain: "clinic-management-system-ba7b8.firebaseapp.com",
  projectId: "clinic-management-system-ba7b8",
  storageBucket: "clinic-management-system-ba7b8.firebasestorage.app",
  messagingSenderId: "900046564250",
  appId: "1:900046564250:web:fce897cfac2a8f063ae823"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
  const db = firebase.firestore();