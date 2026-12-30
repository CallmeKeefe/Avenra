# Privacy Policy

**Last updated:** 2026-12-25

*Avenra is a learning companion prototype. This page describes what data is collected, how it's used, and your rights.*

---

## For Students and Families

### What We Collect
In Avenra's guest-first mode (the core learning experience):

| Data Type | Where It's Stored | Removed When |
|-----------|-------------------|--------------|
| Learning sessions (your thinking, questions, answers) | Your browser only | Page reload, tab close, or manual delete |
| Theme/preferences (light/dark mode, etc.) | Your browser | Clearing site data |
| Language choice | Your browser | Clearing site data |
| Companion settings | Your browser | Reset button or clearing site data |

**We do NOT collect:**
- Your name or email
- Account information
- Learning history to a server
- Analytics or usage tracking
- Audio, video, or screen recordings

### How We Use Your Data
Your data helps you learn. It stays on your device to:
- Remember your progress through the seven-stage learning workflow
- Preserve your preferences
- Show you your own notes and reflections

When you use **Companion**, a message is sent to an AI provider for help. Only what you type and explicitly attach is sent. We don't send your entire history or stored notes.

### AI Provider Disclosure
When Companion helps you, your message goes to:
- **Provider:** Vercel AI Gateway (which routes to Anthropic and/or OpenAI)
- **What's sent:** Your message, conversation history in this tab, your inquiry context, your preferences
- **Privacy:** We cannot control how the provider stores or uses this data

**Before using Companion with real student data:** Review the provider's current terms and let your teacher or guardian know.

### Your Rights
- **See your data:** View all saved sessions in your browser
- **Export your data:** Use the export feature in Settings
- **Delete your data:** Clear sessions, reset preferences, or clear site data

---

## For Teachers and Administrators

### About This Implementation
Avenra V1 is designed for classroom and independent use:

- **No sign-in:** Students can start learning immediately
- **No teacher dashboard:** No class lists, no progress reports sent to teachers
- **Local storage only:** All data stays on the student's device
- **No analytics:** No usage statistics are collected

### Privacy Best Practices
1. Review the AI provider's terms before allowing student use
2. Advise students about what gets sent when using Companion
3. Have students use their own devices or supervised browser sessions
4. Clear site data if devices are shared

### Technical Summary
- Sessions stored in browser memory (Map object)
- Preferences in `localStorage` under key `avenra-companion-profile`
- No cookies, no third-party scripts, no tracking pixels
- Response headers: `Cache-Control: no-store`, `X-Content-Type-Options: nosniff`

---

## Questions or Concerns

Contact the repository owner through GitHub's security reporting feature for technical or security concerns.

---

*This policy reflects the current V1 prototype. Future versions may add features like accounts, cloud sync, or analytics, which would require separate consent.*