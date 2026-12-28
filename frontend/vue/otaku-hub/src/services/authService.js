import {
  signInWithPopup,
  GoogleAuthProvider,
  TwitterAuthProvider,
  signOut,
  onAuthStateChanged,
  setPersistence,
  browserSessionPersistence,
} from 'firebase/auth';
import { auth } from '../firebase/firebaseConfig';

// ✅ Firebase Authentication

export const signInWithGooglePopup = async () => {
  await setPersistence(auth, browserSessionPersistence);
  const result = await signInWithPopup(auth, new GoogleAuthProvider());
  await result.user.reload();
  return auth.currentUser;
};

export const signInWithTwitterPopup = async () => {
  await setPersistence(auth, browserSessionPersistence);
  const result = await signInWithPopup(auth, new TwitterAuthProvider());
  return result.user;
};

export const observeAuthState = (callback) => {
  onAuthStateChanged(auth, callback);
};

export const logout = async () => {
  await signOut(auth);
  console.log('✅ User logged out.');
};
