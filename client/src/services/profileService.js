import { db } from './firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

/**
 * Fetches user profile data from Firestore.
 * @param {string} uid - User ID
 */
export async function getProfile(uid) {
    const docRef = doc(db, 'users', uid, 'profile', 'basicInfo');
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
        return docSnap.data();
    }
    return null;
}

/**
 * Saves or updates user profile data.
 * @param {string} uid - User ID
 * @param {Object} data - Profile data (age, height, weight, etc.)
 */
export async function saveProfile(uid, data) {
    const docRef = doc(db, 'users', uid, 'profile', 'basicInfo');
    await setDoc(docRef, {
        ...data,
        updatedAt: new Date().toISOString()
    }, { merge: true });
}

/**
 * Checks if the user has completed onboarding.
 */
export async function isOnboardingComplete(uid) {
    const profile = await getProfile(uid);
    return !!profile;
}
