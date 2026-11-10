import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as fbSignOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  getDocFromServer,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { UserProfile, UserDataStore } from '../types';

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// CRITICAL: Explicitly pass firestoreDatabaseId from configuration
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Error Handling complying with skill guidelines
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Connection test as required by skill instructions
export async function testConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn('Firestore is in offline mode or database is initializing.');
      return false;
    }
    // Permissions error on non-existent test document is normal when security rules block undefined paths
    return true;
  }
}

// Sign-in with Google via popup
export async function signInWithGoogle(): Promise<User> {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error('Google Sign-In Error:', error);
    throw error;
  }
}

// Sign-out
export async function signOutFromFirebase(): Promise<void> {
  try {
    await fbSignOut(auth);
  } catch (error) {
    console.error('Sign-Out Error:', error);
  }
}

// Save Pupil Profile to Firestore
export async function saveUserProfileToFirestore(profile: UserProfile): Promise<void> {
  const docPath = `users/${profile.id}`;
  try {
    const userDocRef = doc(db, 'users', profile.id);
    await setDoc(userDocRef, {
      id: profile.id,
      name: profile.name,
      email: profile.email,
      school: profile.school || 'École primaire Bénin',
      department: profile.department || 'Littoral',
      avatarSeed: profile.avatarSeed || 'Bio',
      createdAt: new Date(profile.createdAt).toISOString(),
    }, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}

// Fetch Pupil Profile from Firestore
export async function getUserProfileFromFirestore(userId: string): Promise<UserProfile | null> {
  const docPath = `users/${userId}`;
  try {
    const userDocRef = doc(db, 'users', userId);
    const snap = await getDoc(userDocRef);
    if (snap.exists()) {
      const data = snap.data();
      return {
        id: data.id,
        name: data.name,
        email: data.email,
        school: data.school,
        department: data.department,
        avatarSeed: data.avatarSeed || 'Bio',
        createdAt: new Date(data.createdAt).getTime() || Date.now(),
      };
    }
    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, docPath);
  }
}

// Save User Study Data (Quiz progress, bookmarks, daily challenge) to Firestore
export async function saveUserDataToFirestore(userData: UserDataStore): Promise<void> {
  const docPath = `user_data/${userData.userId}`;
  try {
    const dataDocRef = doc(db, 'user_data', userData.userId);
    await setDoc(dataDocRef, {
      userId: userData.userId,
      progress: userData.progress,
      bookmarks: userData.bookmarks || [],
      dailyChallenge: userData.dailyChallenge || null,
      generatedImages: userData.generatedImages || [],
      updatedAt: new Date().toISOString(),
    }, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}

// Fetch User Study Data from Firestore
export async function getUserDataFromFirestore(userId: string): Promise<UserDataStore | null> {
  const docPath = `user_data/${userId}`;
  try {
    const dataDocRef = doc(db, 'user_data', userId);
    const snap = await getDoc(dataDocRef);
    if (snap.exists()) {
      const data = snap.data();
      return {
        userId: data.userId,
        progress: data.progress,
        bookmarks: data.bookmarks || [],
        dailyChallenge: data.dailyChallenge || undefined,
        generatedImages: data.generatedImages || [],
      };
    }
    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, docPath);
  }
}

export { onAuthStateChanged };
