# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

NutriSnap is an AI-powered nutrition tracking PWA that allows users to snap photos of food for instant nutritional analysis. It uses Google Gemini AI for image analysis and personalized workout/diet plan generation.

## Architecture

**Monorepo Structure:**
- `client/` - React + Vite frontend (PWA)
- `server/` - Express.js backend API
- Firebase for authentication and Firestore database

**Data Flow:**
1. User captures food image via camera or file upload
2. Image sent to Express backend (`/api/analyze`)
3. Backend uses Google Gemini to analyze food and return nutrition data
4. Results saved to Firestore under user's `food_logs` subcollection
5. User profile stored in `users/{uid}/profile/basicInfo`

**Security Model:**
- Firestore rules enforce user-scoped access (users can only read/write their own data)
- API keys (Gemini) are kept server-side only
- CORS configured for client-server communication

## Development Commands

**Client (from `client/`):**
```bash
npm run dev       # Start Vite dev server (http://localhost:5173)
npm run build     # Production build
npm run lint      # ESLint
npm run preview   # Preview production build
```

**Server (from `server/`):**
```bash
npm start         # Start with node
npm run dev       # Start with nodemon (auto-reload)
```

**Full Development Setup:**
1. Start server: `cd server && npm run dev`
2. Start client: `cd client && npm run dev`
3. Server runs on port 3000, client on port 5173

## Key Configuration

**Environment Variables (root `.env` file):**
```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_GEMINI_API_KEY=       # Used by server
VITE_API_BASE_URL=http://localhost:3000
CLIENT_URL=http://localhost:5173
PORT=3000
```

**Server looks for `.env` in its own directory** (`server/.env`) - the path resolution is handled in `server/index.js`.

## Code Organization

**Frontend (`client/src/`):**
- `services/` - API abstraction layer (Firebase, nutrition, profile, food logs, plans)
- `contexts/` - React context (AuthContext for Firebase auth state)
- `pages/` - Route components: Home, Scanner, History, Profile, WorkoutPlan, DietPlan, Login
- `pages/onboarding/` - Multi-step onboarding flow (BasicInfo, Goals, Activity, Lifestyle, DietPreferences)
- `components/features/` - Reusable feature components (CameraCapture, NutritionCard, HistoryList)
- `hooks/` - Custom React hooks (useCamera)

**Backend (`server/`):**
- Single Express server in `index.js` with three main endpoints:
  - `POST /api/analyze` - Food image analysis via Gemini
  - `POST /api/generate-workout` - Personalized workout plan generation
  - `POST /api/generate-diet` - Personalized diet plan generation

**Firestore Collections:**
```
users/{uid}/
  - profile/basicInfo     # User profile data
  - food_logs/{logId}     # Food scan history
  - workout_plan/current  # Generated workout plan
  - diet_plan/current     # Generated diet plan
```

## Important Implementation Details

**Image Handling:**
- Images are captured as base64 and sent to the backend for analysis
- Base64 data is extracted from the data URL before sending to Gemini
- Server accepts images up to 10MB (configured in Express)

**PWA Configuration:**
- Uses `vite-plugin-pwa` for service worker generation
- Manifest configured for mobile installability
- Special CORS headers configured in `vite.config.js` for Firebase auth popup

**Gemini Integration:**
- Model used: `gemini-2.0-flash`
- All prompts return STRICT JSON with specific schemas
- Response text is cleaned (markdown code fences removed) before JSON parsing
- Profile data is passed to prompts for personalized analysis and recommendations

**Authentication:**
- Google Sign-In via Firebase Auth popup
- Auth state managed via AuthContext
- Unauthenticated users see Login page; authenticated users see main app with bottom navigation

**Onboarding Flow:**
- New users are directed to `/onboarding` after first sign-in
- Multi-step form collecting: basic info, goals, activity level, lifestyle, diet preferences
- Onboarding status determined by presence of profile data in Firestore
