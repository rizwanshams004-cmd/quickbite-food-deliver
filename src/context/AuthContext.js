import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Platform } from 'react-native';
import {
  createUserWithEmailAndPassword,
  getRedirectResult,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithCredential,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  updateProfile as updateFirebaseProfile,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { auth, db, requireFirebaseConfig } from '../services/firebase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        const userProfile = await loadUserProfile(firebaseUser.uid);
        setProfile(userProfile);
      } else {
        setProfile(null);
      }
      setInitializing(false);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (Platform.OS !== 'web') return undefined;

    let active = true;

    async function finishRedirectLogin() {
      try {
        const credential = await getRedirectResult(auth);
        if (active && credential?.user) {
          await ensureUserDocument(credential.user);
          const userProfile = await loadUserProfile(credential.user.uid);
          if (active) setProfile(userProfile);
        }
      } catch (error) {
        console.warn('Google redirect sign-in failed:', error?.code || error?.message);
      }
    }

    finishRedirectLogin();

    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(
    () => ({
      user,
      profile,
      initializing,
      loginWithGoogleRedirect,
      login,
      loginWithGooglePopup,
      loginWithGoogleToken,
      register,
      logout,
      refreshProfile: async () => {
        if (!auth.currentUser) return null;
        const nextProfile = await loadUserProfile(auth.currentUser.uid);
        setProfile(nextProfile);
        return nextProfile;
      },
      updateProfile: async (updates) => {
        if (!auth.currentUser) throw new Error('You must be logged in.');
        const userRef = doc(db, 'users', auth.currentUser.uid);
        await updateDoc(userRef, {
          ...updates,
          updatedAt: serverTimestamp(),
        });
        const nextProfile = await loadUserProfile(auth.currentUser.uid);
        setProfile(nextProfile);
        return nextProfile;
      },
    }),
    [user, profile, initializing]
  );

  async function login(email, password) {
    requireFirebaseConfig();
    const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
    await ensureUserDocument(credential.user);
    return credential.user;
  }

  async function register({ name, email, password }) {
    requireFirebaseConfig();
    const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
    await updateFirebaseProfile(credential.user, { displayName: name.trim() });
    await ensureUserDocument(credential.user, { displayName: name.trim() });
    return credential.user;
  }

  async function loginWithGooglePopup() {
    requireFirebaseConfig();
    const provider = createGoogleProvider();
    const credential = await signInWithPopup(auth, provider);
    await ensureUserDocument(credential.user);
    return credential.user;
  }

  async function loginWithGoogleRedirect() {
    requireFirebaseConfig();
    const provider = createGoogleProvider();
    await signInWithRedirect(auth, provider);
  }

  async function loginWithGoogleToken({ idToken, accessToken }) {
    requireFirebaseConfig();
    if (!idToken && !accessToken) {
      throw new Error('Google did not return a sign-in token.');
    }
    const firebaseCredential = GoogleAuthProvider.credential(idToken, accessToken);
    const credential = await signInWithCredential(auth, firebaseCredential);
    await ensureUserDocument(credential.user);
    return credential.user;
  }

  async function logout() {
    await signOut(auth);
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider.');
  }
  return context;
}

async function loadUserProfile(userId) {
  const snapshot = await getDoc(doc(db, 'users', userId));
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
}

async function ensureUserDocument(firebaseUser, overrides = {}) {
  const userRef = doc(db, 'users', firebaseUser.uid);
  const snapshot = await getDoc(userRef);
  const baseProfile = {
    displayName: overrides.displayName || firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'QuickBite user',
    email: firebaseUser.email,
    photoURL: firebaseUser.photoURL || null,
    provider: firebaseUser.providerData?.[0]?.providerId || 'password',
    updatedAt: serverTimestamp(),
    lastLoginAt: serverTimestamp(),
  };

  await setDoc(
    userRef,
    snapshot.exists()
      ? baseProfile
      : {
          ...baseProfile,
          createdAt: serverTimestamp(),
        },
    { merge: true }
  );
}

function createGoogleProvider() {
  const provider = new GoogleAuthProvider();
  provider.addScope('email');
  provider.addScope('profile');
  provider.setCustomParameters({ prompt: 'select_account' });
  return provider;
}
