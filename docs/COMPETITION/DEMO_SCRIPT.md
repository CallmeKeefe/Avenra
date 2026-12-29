# 2–3 Minute Competition Demo Script  
**Cosmo Hacks 2026 — Avenra**  
*Middle/High School Division • Built by: Steven Keefe*

---

## Demo Flow (Approx. 2:30)

### Opening (0:00–0:10)
> “Hi, I’m Steven, and this is **Avenra** — an AI-powered learning companion designed to help students develop independent thinking, critical reasoning, and evidence literacy. I’m competing in Cosmo Hacks 2026, Middle/High School division.”

### Problem Statement (0:10–0:25)
> “The problem we solve: students are handed answers instead of learning *how* to think. Avenra flips this — it guides students through a **seven-stage Independent Thinking Mode** where they form hypotheses, investigate evidence, and reflect on how their thinking changes.”

---

### Live Demo: Complete Learning Session (0:25–1:45)
**Stage 1 – Encounter** *(5s)*  
Show topic entry: “Does social media affect teen mental health?”

**Stage 2 – Think** *(10s)*  
Student articulates initial position, rationale, confidence score.

**Stage 3 – Investigate** *(15s)*  
Search for sources, paste URLs. System validates link health.

**Stage 4 – Verify** *(15s)*  
Select evidence labels (*Supported*, *Contradicted*, *Mixed/Contested*, *Insufficient Evidence*) — demonstrate translation toggle between English/Indonesian.

**Stage 5 – Reflect** *(15s)*  
Compare initial vs. final position. Show “Key Insights” and “Transfer Opportunities.”

---

### Technical Architecture (1:45–2:15)
> “Under the hood: Next.js 15 (App Router), TailwindCSS with warm editorial design tokens, Firebase Auth + Firestore for data persistence, guest-first architecture — no account required to learn. The `firestore.rules` we authored enforces user-scoped access by default denying all cross-user reads/writes.”

---

### Limitations & Next Steps (2:15–2:30)
> “Real STT/TTS requires external provider APIs we haven’t configured here. Local model support is documented and will integrate with Ollama in V2. Our demo today shows a **genuinely workable learning session** that survives page refreshes via LocalStorage — ready for your future testing.”

---

### Call to Action
> “The codebase is at `github.com/CallmeKeefe/Avenra`, licensed MIT, with AI usage disclosed in `AI_USAGE.md`. Thank you!”