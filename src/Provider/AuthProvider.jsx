import React, { useEffect, useState } from "react";
import { createContext } from "react";
import { auth } from "../Firebase/firebase.config";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
export const AuthContext = createContext();
import { GoogleAuthProvider } from "firebase/auth";

const goggleProvider = new GoogleAuthProvider();


const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const signIn = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };
const goggleSignIn = () => {
    setLoading(true);
    return signInWithPopup(auth,goggleProvider)
}
  const logOut = () => {
    setLoading(true);
    return signOut(auth);
  };
  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => {
      unSubscribe();
    };
  }, []);
  const authData = {
    user,
    createUser,
    signIn,
    logOut,
    loading,
    goggleSignIn,
    
  };
  return <AuthContext value={authData}>{children}</AuthContext>;
};

export default AuthProvider;
