// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {createUserWithEmailAndPassword,
   getAuth,
    signInWithEmailAndPassword,
    signOut} from "firebase/auth";
import { addDoc,
   collection, 
   getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyCpKkmxFifZmHJGNsgeIeT6Nd496-HifZo",
  authDomain: "netflix-clone-805cd.firebaseapp.com",
  projectId: "netflix-clone-805cd",
  storageBucket: "netflix-clone-805cd.firebasestorage.app",
  messagingSenderId: "267687424183",
  appId: "1:267687424183:web:4490a7796bad485a9b1d32"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name,email,password) => {
    try{
       const res =  await createUserWithEmailAndPassword(auth,email,password);
       const user = res.user;
       await addDoc(collection(db,"user"), {
        uid:user.uid,
        name,
        authProvider: "local",
        email,
       });
    }catch(error){
        console.log(error);
        alert(error.code);
    }
}

const login = async (email,password) => {
    try {
      await signInWithEmailAndPassword(auth,email,password);
    }catch(error){
      console.log(error);
      alert(error.code);
    }
}

const logout = () =>{
  signOut(auth);
}
export {auth, db, login, signup, logout}