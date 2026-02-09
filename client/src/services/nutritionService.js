/**
 * Service to analyze food images and return nutritional data.
 * Calls the local backend to protect API keys.
 */

const API_ENDPOINT = `${import.meta.env.VITE_API_BASE_URL}/api/analyze`;

export async function analyzeFood(imageBase64, profile = null) {
    try {
        const response = await fetch(API_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ image: imageBase64, profile }),
        });

        if (!response.ok) {
            // Try to parse error message
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.error || `Server Error: ${response.statusText}`);
        }

        const data = await response.json();

        if (data.error) {
            throw new Error(data.error);
        }

        return data;

    } catch (error) {
        console.error("Analysis Service Failed:", error);
        // Fallback to mock if server is down or errors, for better UX? 
        // Or just rethrow. Let's rethrow to be explicit about the backend requirement for now.
        // If we wanted, we could uncomment the mock fallback here.
        // return mockAnalyze(); 
        throw error;
    }
}

// Mock kept for reference or fallback if needed
async function mockAnalyze() {
    await new Promise(resolve => setTimeout(resolve, 2000));
    return {
        foodName: "Pepperoni Pizza (Mock)",
        calories: 285,
        macros: { protein: 12, carbs: 36, fat: 10 },
        assessment: "High Calorie",
        assessmentColor: "orange",
        suggestions: [
            { name: "Whole Wheat Veggie Pizza", calories: 180, reason: "Higher fiber." },
            { name: "Zucchini Boats", calories: 120, reason: "Low carb." }
        ]
    };
}
