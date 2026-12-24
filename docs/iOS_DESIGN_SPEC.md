# Avenra iOS — Design Specification (future deliverable)

**Status:** design specification only. The repository contains a responsive Next.js web application; it does **not** contain a native iOS target. This document scopes a separate, future iOS deliverable and must not be read as a claim that a native app exists.

**Platform basis:** Apple Human Interface Guidelines (tab bars, navigation stacks, sheets, safe areas, motion, accessibility, permissions). The HIG pages could not be read through the text fetcher during this pass; treat patterns here as the team's working summary and validate them against the current HIG before implementation.

## 1. Platform stance

- The web app remains the primary product (D-002). Native mobile apps are listed as a **non-goal** in `PRODUCT_BRIEF.md`; this spec prepares a deliberate later phase rather than promising native code now.
- Follow the same product decisions on iOS: no accounts required (D-008), no analytics/trackers (D-013), seven revisitable stages (D-014), four evidence labels (D-009), manual sources (D-011), local AI deferred (D-012), storage technology still open (D-006).
- If local persistence is approved for iOS, prefer on-device storage (SwiftData / SQLite) with explicit export and delete — never a silent cloud sync. Account sync requires a new decision and guardian consent review.

## 2. Information architecture (iOS)

Five-tab bar, mirroring the web's primary destinations with iOS idioms:

| Tab | SF Symbol (proposed) | Root screen |
| --- | --- | --- |
| Learn | `books.vertical` | Overview (hero, inquiry composer, seven-stage journey, recent sessions) |
| Practice | `brain` | Workspace hub → seven-stage learning stack |
| Companion | `bubble.left.and.text.bubble.right` | Companion threads and coaching surface |
| Library | `books.vertical.fill` / `archivebox` | Knowledge Library (sessions, reflections, notes, sources) |
| More | `ellipsis.circle` | Live, Models, Settings, Privacy, Terms, About |

- **Navigation stacks** inside each tab: push for detail (workspace stage, thread, model detail, legal page); keep the tab bar visible on pushes except in the full-screen Live session and the Companion composer (where the keyboard owns the bottom edge).
- **Sheets** (`.sheet`, `presentationDetents`) for: new inquiry (`.large`), quick voice (`.height(360)` / medium), model detail (`.large`), filters (medium), stage prompts (medium).
- **Full-screen cover** for: Live session, first-run permission explainers, Companion voice mode.
- **Modals vs pushes:** prefer pushes for browsing (Library item → session, model → detail); sheets for short tasks that return to context; confirm dialogs only for destructive actions (`Clear sessions`, `Deny source access`).
- **Compact navigation rail** only on iPad: `NavigationSplitView` with the sidebar groups Learn / Assist / Explore / System, matching the web sidebar.

## 3. Visual language on iOS

- **Palette:** same semantic tokens as the web — ivory paper `#F3EDE2`, paper `#FBF9F4`, ink `#211C2C`, violet accent `#6244A7`, teal `#28675A`, sand `#E8D2B5`. Dark mode uses the web's aubergine tokens (`#15121C` canvas, `#211D2B` raised surface, lifted violet accent).
- **Type:** New York (serif) for display headings to echo DM Serif Display; SF Pro for interface/body. Support Dynamic Type from `.caption` to `.largeTitle`; never fix heading heights. Evidence labels and metadata use `.footnote` / `.caption` with `.monospacedDigit()` for numbers.
- **Spacing:** 4pt grid; screen gutters 16pt compact / 24pt regular; cards 16pt padding, 14–20pt corner radius; ink panels 22–26pt radius.
- **Touch targets:** 44×44pt minimum. Primary buttons 50pt tall with rounded 12pt corners; tactile press feedback via scale (0.98) + opacity rather than a 3D key edge.
- **Icons:** SF Symbols with consistent weight (`.regular` / `.medium` in controls). No emoji in product UI.
- **Motion:** 0.2–0.3s ease-out transitions; springs only for sheets; respect **Reduce Motion** (cross-fade instead of slide; disable zoom and looping rings). Haptics: `.impactOccurred(intensity: .light)` on primary press, `.success` on reflection completion, `.warning` on denied permission — never on every tap.

## 4. Screen layouts

### 4.1 Learn — Overview

```
┌────────────────────────────────┐
│ 9:41                    ···    │  status bar
│ Avenra                  ⌘      │  large title + quick-jump (long-press)
│ Independent Thinking Mode      │
│ Make room for better          │  New York, largeTitle
│ questions.                     │
│                                │
│ ╭────────────────────────────╮ │  ink inquiry card
│ │ NEW INQUIRY                │ │
│ │ What do you want to think  │ │  multiline text field
│ │ through?                   │ │
│ │ [ Begin learning → ]       │ │  50pt primary key
│ ╰────────────────────────────╯ │
│                                │
│ THE METHOD                     │
│ 01──02──03──04──05──06──07     │  stage dots + names
│ Encounter … Reflect            │
│                                │
│ RECENT SESSIONS        View all│
│ ╭────────────────────────────╮ │
│ │ 01  Does homework help?    │ │  ledger rows
│ │     Investigate · 2 min    │ │
│ ╰────────────────────────────╯ │
│ Temporary session footnote     │
├────────────────────────────────┤
│ Learn  Practice  Companion …   │  tab bar (49pt + safe area)
└────────────────────────────────┘
```

### 4.2 Practice — Workspace

- **Header:** compact title with the inquiry question; trailing `ellipsis` menu (Open investigation notebook, Open reflection, Clear).
- **Stage rail:** horizontal `ScrollView` of seven numbered nodes with stage tone; current node filled, completed nodes ticked, revisitable at any time; vertical page pager for stages (`TabView(.page)` optional setting).
- **Stage body:** one scroll view with a stage title, description, prompts disclosure, form fields, and a pinned bottom bar (`Back` secondary, `Continue` primary) above the safe area.
- **Inputs:** ruled-paper feel via subtle separators; confidence uses a `Slider` + large serif value; evidence labels are a 2×2 grid of selectable chips with text and tick.
- **Completion:** on Reflect completion show a summary sheet (starting vs final position, confidence delta) with `Done` returning to Overview.

### 4.3 Companion

- **Thread list** as the tab root when no thread is open: rows with title, message count and stage context chip; `+` in the navigation bar starts a new thread; empty state explains in-tab/temporary storage.
- **Conversation:** messages list with the user bubble trailing (violet tint) and Companion reply leading (paper surface + Avenra mark avatar). A **status capsule** above the composer shows the live agent state (Listening · Thinking · Searching · Reading · Generating · Waiting for permission · Completed · Failed) and expands to tool activity rows.
- **Permission prompt:** an inline **ink card** in the conversation (not a system alert) asking to read an outside source, with `Allow once` and `Deny`; never auto-approve external reads.
- **Composer:** multiline expanding field, attach-context chip, microphone button (opens the voice sheet), send button. Keyboard avoidance via `safeAreaInset`.
- **Context sheet:** current inquiry summary + `Attach inquiry`; shows exactly what the companion may see.

### 4.4 Live session

- **Pre-session sheet:** three channel cards (Voice, Camera, Screen) with plain-language permission purpose before any system prompt; primary `Start voice session`.
- **Active session (full-screen cover):** ink stage with channel previews — waveform + mic level; mirrored camera preview; screen broadcast preview. Top status bar lists active channels with a green dot; `End session` always reachable.
- **Controls:** large circular buttons above the safe area — Mute (keeps session), Camera toggle, Screen share toggle, End. Mute state keeps the waveform flat and labelled.
- **Privacy:** system indicators plus in-app "Camera active / Screen shared" badges; stopping or backgrounding ends capture (no background capture); nothing recorded by default.
- **Permissions (Info.plist strings):**
  - `NSMicrophoneUsageDescription` — "Avenra uses the microphone only while you hold a live session, to show your voice level. Audio is not recorded."
  - `NSCameraUsageDescription` — "Avenra shows a local camera preview so you can point at your work during a live session. Video is not recorded."
  - Screen sharing: use **in-app screen sharing** first; system-wide broadcast via ReplayKit is a separate opt-in extension and must show the system broadcast picker.
  - Speech recognition: if transcription is added, prefer **on-device** `SFSpeechRecognizer` requiring on-device support; do not send audio to a remote speech service without explicit consent and a decision record.
- **Transcript:** review sheet (after session) with Copy, Share, and `Save to inquiry` only when file/storage decisions are approved.

### 4.5 Model Library

- **Root:** search field (`.searchable`), filter chips for capability and size, and a list of model rows (name, provider, capability chips, default size, context). A header card shows browser/device-reported hardware and the "Local runtime not available" status.
- **Detail (push):** summary, capability chips, labelled metadata fields (provider, parameters, download size, context, quantization, vision/audio, languages, licence, runtime, hardware estimate), variant tags list, fit estimate with caveat, disabled `Download` with planned lifecycle states as static rows, source link and cloud-tag note.
- **Planned download sheet (design reference, not functional):** Available → Queued → Downloading (progress, pause/resume/cancel) → Verifying → Installed → Remove; storage usage and error/retry states. On iOS, downloads are only meaningful once a local runtime exists and D-012 is revisited.

### 4.6 Knowledge Library

- **Root:** `.searchable` + segmented filter (All / Sessions / Reflections / Notes / Sources with counts). Rows: type badge, session name (for non-session items), title or excerpt, relative date.
- **Swipe actions:** session rows support `Delete` (destructive, confirmation) and `Open`; other rows open the session at the relevant stage.
- **Collections (planned):** disabled placeholder card explaining the storage decision (D-006).

### 4.7 Settings, Privacy and legal

- **Settings list (grouped):** Appearance (System / Light / Dark), Language (English / Bahasa Indonesia), Accessibility (Reduce motion override, text size follows Dynamic Type), Companion & voice (status + disabled planned controls), Models (status + link), Privacy & data (storage inventory, Export JSON, Clear sessions, confirm dialog), Legal (Privacy Policy, Terms of Service, AI usage).
- **Legal screens:** push with readable measure (~65 characters), inline table of contents on iPad, sticky "Effective" date, draft notice.

## 5. Accessibility

- VoiceOver: every control has a label; evidence labels announce "Supported, selected"; stage nodes announce "Stage 3 of 7, Attempt, current, completed"; capture badges are announced as status changes with `.announcement`.
- Dynamic Type up to AX5 for reading screens; tables and chips wrap rather than truncate; buttons grow vertically.
- Contrast: match web targets (body text ≥ 7:1, secondary ≥ 4.5:1).
- Reduce Motion and Reduce Transparency respected for ink panels, scrims and rings.
- Focus order follows visual order; modal sheets trap focus and restore it on dismiss.

## 6. Privacy and permissions

- No analytics, advertising or third-party SDKs in the iOS target (D-013).
- No account required; guest-first (D-008).
- No background microphone/camera/screen capture; capture stops when the app backgrounds.
- No recording or retention of captured media by default.
- Local storage approach requires a recorded decision (D-006); until then, iOS dialog models mirror the web honestly.

## 7. Delivery notes

- Implementation would be a new, separately scoped SwiftUI target (or app) owned by the project, reusing this specification's tokens and copy keys rather than copying web markup.
- Until that phase is approved, the web application at `/` is the complete product surface, and this document is a design reference only.
