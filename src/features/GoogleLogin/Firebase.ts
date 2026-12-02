
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAbuKT0aqN_oiiYdpH1kUmV5288KuF0yBI",
  authDomain: "wild-life-85614.firebaseapp.com",
  databaseURL: "https://wild-life-85614-default-rtdb.firebaseio.com",
  projectId: "wild-life-85614",
  storageBucket: "wild-life-85614.appspot.com",
  messagingSenderId: "175111000837",
  appId: "1:175111000837:web:6bc290d51d501680acdd6c"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
