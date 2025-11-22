import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  updateProfile
} from "firebase/auth";
import { auth } from "./config";

const googleProvider = new GoogleAuthProvider();

export const loginUser = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);

export const registerUser = (email, password) =>
  createUserWithEmailAndPassword(auth, email, password);

export const googleSignIn = () => signInWithPopup(auth, googleProvider);

export const signOutUser = () => firebaseSignOut(auth);

export const onAuthStateChange = (callback) =>
  onAuthStateChanged(auth, callback);

export const updateUserProfile = async (profile) => {
  try {
    if (!auth.currentUser) return false;

    await updateProfile(auth.currentUser, profile);
    return true;
  } catch (error) {
    console.error("Profile update error:", error);
    return false;
  }
};
