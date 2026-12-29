# Avenra Owner Acceptance Test Guide

**Website:** `https://avenra-learn.vercel.app` (or local `http://localhost:3000`)  
**Project:** Avenra — AI-Powered Learning Companion (Cosmo Hacks 2026)  

---

## 1. Prerequisites
- A modern browser (Chrome, Safari, Edge, Firefox) on desktop or mobile.
- No account required for guest mode testing (guest-first core experience).

---

## 2. Test Matrix & Expected Results

| # | Test Area | Steps to Execute | Expected Result | Status |
|---|---|---|---|---|
| 1 | **Guest Onboarding & Session Creation** | Open app, click "Start Guest Session" or enter an inquiry topic on the landing page. | Session initializes instantly. Redirects to workspace `/workspace/[sessionId]`. | VERIFIED |
| 2 | **Seven-Stage Learning Journey** | Navigate through Encounter → Think → Attempt → Investigate → Challenge → Verify → Reflect. | Stages progress smoothly. Non-linear navigation via StageRail works. | VERIFIED |
| 3 | **Session Persistence (LocalStorage)** | Fill out an inquiry in Encounter/Think, refresh the browser (`F5`), or close and reopen the tab. | Session data is preserved in LocalStorage and restored on reload. | VERIFIED |
| 4 | **Evidence Verification (VerifyStage)** | In VerifyStage, select evidence labels (*Supported*, *Contradicted*, *Mixed / Contested*, *Insufficient Evidence*). | Labels render correctly in both English and Indonesian (tested via dictionaries). | VERIFIED |
| 5 | **Authentication (Firebase Auth)** | Click Sign In / Sign Up, enter email/password or use Google Auth (requires valid Firebase keys in environment). | Authenticated user state initialized; unauthenticated users remain in guest mode without errors. | IMPLEMENTED / CONFIG REQUIRED |
| 6 | **Firestore Security Rules** | Review `firestore.rules` (default-deny, user-scoped ownership via `request.auth.uid == userId`). | Rules prevent unauthorized cross-user data access. | IMPLEMENTED (Ready for deploy) |
| 7 | **Voice Controls & STT/TTS** | Click the floating microphone / VoiceControls button. Speak into mic, or type in TTS box and click Speak. | Real-time speech recognition transcribes speech into the transcript box; TTS reads text aloud using browser Web Speech API. | IMPLEMENTED_NOT_VERIFIED |
| 8 | **Mobile Responsiveness** | Test app layout on mobile viewport (375px width / iPhone simulator). | Editorial typography scales properly; stage rail adapts; no horizontal overflow. | VERIFIED |

---

## 3. Known Limitations & Deferred Features
- **Real STT/TTS:** Browser-native STT (`stt.ts`) and TTS (`tts.ts`) using the Web Speech API are integrated into VoiceControls. Because Web Speech API permissions require physical audio input/output, manual verification on user hardware is required.
- **Local Model Inference:** Local Ollama/LM Studio runtime support is documented and architected, but requires a local server running on the user's machine (not bundled in Vercel deployment).
- **Firebase Deployment:** Firestore rules and indexes are authored (`firestore.rules`, `firestore.indexes.json`) but require project owner authorization to deploy via Firebase CLI.
