import { db } from './firebase';
import {
    collection,
    addDoc,
    query,
    where,
    orderBy,
    getDocs,
    serverTimestamp
} from 'firebase/firestore';

/**
 * Saves a nutrition analysis result to Firestore for the given user.
 * @param {string} userId - The Firebase Auth UID.
 * @param {Object} nutritionData - The result from GEMINI.
 * @param {string} imageData - The base64 image (optional, might want to save to Storage instead if large).
 */
export async function saveFoodLog(userId, nutritionData, imageData = null) {
    try {
        const logData = {
            ...nutritionData,
            timestamp: serverTimestamp(),
            // We store the image too if needed, but consider Firestore limits (1MB per doc)
            // For now, let's keep it minimal or store a thumbnail if possible.
            // image: imageData ? (imageData.length < 500000 ? imageData : null) : null
        };

        const docRef = await addDoc(collection(db, 'users', userId, 'food_logs'), logData);
        return docRef.id;
    } catch (error) {
        console.error("Error saving food log:", error);
        throw error;
    }
}

/**
 * Fetches food logs for a specific user, ordered by most recent.
 * @param {string} userId - The Firebase Auth UID.
 * @returns {Promise<Array>} List of food logs.
 */
export async function getUserFoodLogs(userId) {
    try {
        const logsRef = collection(db, 'users', userId, 'food_logs');
        const q = query(logsRef, orderBy('timestamp', 'desc'));
        const querySnapshot = await getDocs(q);

        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            timestamp: doc.data().timestamp?.toDate() // Convert Firestore timestamp to JS Date
        }));
    } catch (error) {
        console.error("Error fetching food logs:", error);
        throw error;
    }
}
