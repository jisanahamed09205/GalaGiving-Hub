// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBy8UdwX_3EbyJjuBuQiH1avVN2mGk1zBk",
  authDomain: "galagiving-hub.firebaseapp.com",
  projectId: "galagiving-hub",
  storageBucket: "galagiving-hub.appspot.com",
  messagingSenderId: "494326839360",
  appId: "1:494326839360:web:a5fe787394dd69915347a5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;