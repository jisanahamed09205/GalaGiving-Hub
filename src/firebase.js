import {initializeApp} from 'firebase/app'
import {getAuth} from 'firebase/auth'
// Web config is public by design. Access is controlled in the Firebase console.
const firebaseConfig = {
  apiKey: "AIzaSyBy8UdwX_3EbyJjuBuQiH1avVN2mGk1zBk",
  authDomain: "galagiving-hub.firebaseapp.com",
  projectId: "galagiving-hub",
  storageBucket: "galagiving-hub.appspot.com",
  messagingSenderId: "494326839360",
  appId: "1:494326839360:web:a5fe787394dd69915347a5"
};
export const auth=getAuth(initializeApp(firebaseConfig))
