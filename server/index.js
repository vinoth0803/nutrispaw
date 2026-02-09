const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Load environment variables from specific path or default
// Assuming .env is in the root of the project (one level up) 
// or in the server folder. Let's try root first if we run from root.
const path = require('path');
dotenv.config({ path: path.resolve(__dirname, '.env') });

console.log("Current working directory:", process.cwd());
console.log("Loading .env from:", path.resolve(__dirname, '.env'));
console.log("GEMINI_API_KEY present:", !!(process.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY));


const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true
}));
app.use(express.json({ limit: '10mb' }));

const GEMINI_API_KEY = process.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
    console.error("❌ Error: GEMINI_API_KEY is missing in .env file.");
}

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

app.post('/api/analyze', async (req, res) => {
    try {
        const { image, profile } = req.body;

        if (!image) {
            return res.status(400).json({ error: "No image data provided" });
        }

        if (!GEMINI_API_KEY) {
            return res.status(500).json({ error: "Server missing API Key configuration" });
        }

        console.log("Processing image analysis request with goal-based feedback...");

        // Remove header i.e. "data:image/jpeg;base64,"
        const base64Data = image.split(',')[1] || image;

        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

        const prompt = `
      You are a Nutritionist AI. Analyze this image of food.
      User Goal: ${profile?.goals || 'general health'}
      User Stats: ${profile ? JSON.stringify(profile.basicInfo) : 'unknown'}

      Identify the main food item and estimate its nutritional content.
      Provide feedback ALIGNED with the user's goal (e.g., if fat loss, mention if it's high calorie).
      
      Return a STRICT JSON object (no markdown formatting) with this schema:
      {
        "foodName": "Short descriptive name",
        "calories": number (integer estimate),
        "macros": { 
          "protein": number (grams), 
          "carbs": number (grams), 
          "fat": number (grams) 
        },
        "assessment": "Goal-aligned feedback like 'Good for Muscle Gain' or 'Too high in fat for your goal'",
        "assessmentColor": "One of: 'green', 'orange', 'red', 'gray'",
        "suggestions": [
          {
            "name": "Healthier Alternative Name",
            "calories": number,
            "reason": "Why it fits your goal better"
          }
        ]
      }
      
      If the image is not food, return { "error": "Not food detected" } inside the JSON.
    `;

        const result = await model.generateContent([
            prompt,
            {
                inlineData: {
                    data: base64Data,
                    mimeType: "image/jpeg",
                },
            },
        ]);

        const response = await result.response;
        const text = response.text();

        // Clean up markdown if present
        const cleanJson = text.replace(/```json|```/g, '').trim();
        const data = JSON.parse(cleanJson);

        res.json(data);
        console.log("Analysis successful");

    } catch (error) {
        console.error("Analysis Error:", error);
        res.status(500).json({ error: "Failed to process image", details: error.message });
    }
});

app.post('/api/generate-workout', async (req, res) => {
    try {
        const { profile } = req.body;
        if (!profile) return res.status(400).json({ error: "Profile data is required" });

        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        const prompt = `
            You are a Professional Fitness Coach. Generate a personalized workout plan based on this user profile:
            ${JSON.stringify(profile)}

            Guidelines:
            - If "activityType" is "home", focus on bodyweight/minimal equipment.
            - If "gym", include hybrid/gym exercises.
            - Provide clear instructions, reps, sets, and rest times.
            - Focus on progressive overload.
            - Tone: Friendly, coach-like, encouraging.

            Return a STRICT JSON object:
            {
                "title": "Plan Name",
                "overview": "Short description",
                "days": [
                    {
                        "day": "Day 1",
                        "focus": "Upper Body / Cardio etc",
                        "exercises": [
                            {
                                "name": "Exercise Name",
                                "sets": "number",
                                "reps": "number or duration",
                                "rest": "rest time",
                                "instructions": ["Step 1", "Step 2"],
                                "targetMuscles": ["Muscle 1"],
                                "safetyTips": "Tip"
                            }
                        ]
                    }
                ],
                "benefits": ["Benefit 1"],
                "safetyWarning": "Universal safety disclaimer"
            }
        `;

        const result = await model.generateContent(prompt);
        const text = result.response.text();
        const cleanJson = text.replace(/```json|```/g, '').trim();
        res.json(JSON.parse(cleanJson));
    } catch (error) {
        console.error("Workout Generation Error:", error);
        res.status(500).json({ error: "Failed to generate workout plan", details: error.message });
    }
});

app.post('/api/generate-diet', async (req, res) => {
    try {
        const { profile, preferences } = req.body;
        if (!profile) return res.status(400).json({ error: "Profile data is required" });

        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        const prompt = `
            You are a Professional Nutritionist. Generate a personalized diet plan based on:
            Profile: ${JSON.stringify(profile)}
            Preferences: ${JSON.stringify(preferences)}

            CRITICAL RULES:
            - ONLY natural, commonly available foods.
            - NO supplements, chemical powders, or medicines.
            - Affordable and easy to buy.
            - Indian-friendly by default but adjustable to user region.
            - Tone: Helpful coach.

            Return a STRICT JSON object:
            {
                "title": "Diet Plan Name",
                "calories": number,
                "macros": { "protein": "g", "carbs": "g", "fat": "g" },
                "meals": [
                    {
                        "type": "Breakfast/Lunch/Snack/Dinner",
                        "items": [
                            { "name": "Food Item", "portion": "Size", "calories": number, "macros": { "p": 0, "c": 0, "f": 0 } }
                        ],
                        "totalTime": "Prep time"
                    }
                ],
                "hydrationAdvice": "Water intake tips",
                "shoppingList": ["Item 1", "Item 2"]
            }
        `;

        const result = await model.generateContent(prompt);
        const text = result.response.text();
        const cleanJson = text.replace(/```json|```/g, '').trim();
        res.json(JSON.parse(cleanJson));
    } catch (error) {
        console.error("Diet Generation Error:", error);
        res.status(500).json({ error: "Failed to generate diet plan", details: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
