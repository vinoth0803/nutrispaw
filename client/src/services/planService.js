import { db } from './firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

/**
 * Generates a workout plan by calling the backend and saves it to Firestore.
 */
export async function generateWorkoutPlan(uid, profile) {
    const response = await fetch(`${API_BASE}/api/generate-workout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile })
    });

    if (!response.ok) throw new Error('Failed to generate workout plan');

    const plan = await response.json();
    await setDoc(doc(db, 'users', uid, 'workout_plan', 'current'), plan);
    return plan;
}

/**
 * Generates a diet plan by calling the backend and saves it to Firestore.
 */
export async function generateDietPlan(uid, profile, preferences) {
    const response = await fetch(`${API_BASE}/api/generate-diet`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile, preferences })
    });

    if (!response.ok) throw new Error('Failed to generate diet plan');

    const plan = await response.json();
    await setDoc(doc(db, 'users', uid, 'diet_plan', 'current'), plan);
    return plan;
}

/**
 * Fetches the current plans from Firestore.
 */
export async function getCurrentPlans(uid) {
    const workoutRef = doc(db, 'users', uid, 'workout_plan', 'current');
    const dietRef = doc(db, 'users', uid, 'diet_plan', 'current');

    const [workoutSnap, dietSnap] = await Promise.all([
        getDoc(workoutRef),
        getDoc(dietRef)
    ]);

    return {
        workout: workoutSnap.exists() ? workoutSnap.data() : null,
        diet: dietSnap.exists() ? dietSnap.data() : null
    };
}
