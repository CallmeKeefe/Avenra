# Reference analysis — Avenra design research log

This log records what was actually inspected for the Avenra redesign, what each reference contributed, and what could not be reached. It covers the design pass that produced the Field Journal system and the product-area pass that added Companion, Live, the Model Library, Knowledge Library, Settings and the legal pages.

## Method

- UI references were inspected by opening their public pages and reading the rendered text, artwork and interaction descriptions available through a text fetcher. Where a site was reachable only as a landing summary (no component detail), only the described principles were used.
- Product references (Ollama, Wispr Flow, Gemini Live help, Apple HIG) were inspected for behaviour and copy conventions, not for visual copying.
- No proprietary branding, artwork or complete screens was reproduced. Every pattern below was translated into Avenra's own tokens, copy and constraints.
- Model Library metadata is a reference snapshot of `ollama.com/library`, checked **23 December 2026**. Sizes, licences and tags change; the UI links back to each model card.

## Reachability log

| Reference | Status | Notes |
| --- | --- | --- |
| (Not Boring) Calculator (godly.design) | Inspected | Listing + screenshots |
| (Not Boring) Habits (godly.design) | Inspected | Listing + screenshots |
| (Not Boring) Vibes (godly.design) | Inspected | Listing + screenshots |
| (Not Boring) Camera (godly.design) | Inspected | Listing + screenshots |
| 1Password (godly.design) | Inspected | Listing + screenshots |
| Trading Dashboard (Dribbble, Ronas IT) | Inspected | Artwork + description |
| Griffin (godly.design) | Not accessible | URL returned 404 |
| X posts (uixamjad, desdivj) | Not accessible | No readable content returned |
| Refero.design | Landing only | Pattern taxonomy read; individual screens not available |
| Ollama Library (`ollama.com/library`) and model pages | Inspected | Index + 11 model pages fetched as text |
| Wispr Flow (`wisprflow.ai/features`, `docs.wisprflow.ai`) | Inspected | Feature copy + help-centre structure |
| Gemini Live help (`support.google.com/gemini/answer/15274899`) | Inspected | Full help article text |
| Raycast (`raycast.com`) | Inspected | Homepage, feature copy |
| Arc Browser (EgoCX design-system resource) | Inspected | Written design-system breakdown |
| Apple Human Interface Guidelines (tab bars, sheets) | Not readable | Pages returned title only through the text fetcher; the iOS spec relies on published, widely documented HIG conventions and is flagged for review against current HIG |
| Raycast/other sites' screenshots | Not captured | Text-only inspection this pass |

## What each reference contributed

### (Not Boring) Calculator
- **Observed:** a dark "instrument" panel set against a light canvas; one luminous accent inside the dark surface; tactile, key-like primary controls; sculptural numerals.
- **Translated:** the ink Inquiry Desk on Overview and the ink Voice panel, with a single warm accent for the live microphone level; tactile primary buttons with a lower edge that compresses on press (`shadow-key` → `shadow-key-press`).

### (Not Boring) Habits
- **Observed:** numbered markers joined by hairline rules as a progress device; three visual states (done / current / upcoming); dark panels with one focal element.
- **Translated:** the stage journey nodes (numbered serif markers with a stage tone), the Agent activity step list (done tick, current highlight, pending ring) and the Live session board.

### (Not Boring) Vibes
- **Observed:** a restrained multi-hue progression (violet → teal → sand) used as a thin thread rather than decoration.
- **Translated:** the seven-stage tone scale. Colour always accompanies the stage name and never carries meaning alone.

### 1Password
- **Observed:** calm grouping, label-over-value fields, roomy chips, generous touch targets and one obvious primary action.
- **Translated:** `Field`, `OptionCard`, evidence-label chips with text plus tick, and single-primary-action sections in Settings and channel cards.

### (Not Boring) Camera
- **Observed:** confident, poster-like type hierarchy.
- **Translated:** only the confidence of the type scale (DM Serif Display display sizes, eyebrow rules), not its playful imagery.

### Trading Dashboard (Dribbble)
- **Observed:** per-entity identity tiles, pill filters, airy stacked mobile layout, compact icon-led tab bar.
- **Translated:** model capability chips, the pill filter groups in Models and Library, the mobile bottom tab bar (58px, safe-area aware) and the soft stage-tone tiles in ledgers.

### Ollama Library
- **Observed:** each model leads with a one-line summary and compact capability tags (`tools`, `vision`, `thinking`, `embedding`); detail pages list a tag table with size, context window and input type, followed by a README with licence and hardware notes; cloud tags are mixed in with local ones.
- **Translated:** Model Library rows (name, provider, capability chips, default size, context) with a detail sheet that lists variants as tags, explicit field labels, a rough fit estimate and a disabled download action. Cloud-hosted tags are called out as remote inference, not local privacy. Downloads are never simulated (D-012).

### Wispr Flow
- **Observed:** voice is framed as immediate and natural ("Speak naturally"), with push-to-talk, live transcription, cleanup and a review-and-edit step; the product is native and claims system-wide dictation.
- **Translated:** the persistent floating microphone button and its compact voice panel — start/stop, pause/resume, input-level meter, honest "transcription not connected" review surface, privacy note that audio is analysed locally only. Because a web page cannot dictate across apps, Avenra does **not** claim cross-application dictation; the iOS spec keeps that as a native-only idea.

### Gemini Live (help article)
- **Observed:** explicit start, distinct **Mute** (session continues) vs **End** (session closes), camera and screen sharing as separate toggles, automatic stop when the app is left or the screen locks, a visible sharing card, and captions as an option.
- **Translated:** the Live page's channel cards (Voice, Camera, Screen), Mute keeping the channel open, one-tap stop for each channel, a session board that lists every active channel, automatic stop when leaving the page (`pagehide` + unmount), and a designed but honestly labelled empty state for transcription. No model interprets capture in this build.

### Raycast
- **Observed:** keyboard-first command palette, fast fuzzy jump, compact icon-led rows, actions grouped separately from navigation.
- **Translated:** the Quick jump command menu (⌘K / Ctrl+K) with `Action` and `Page` groups, arrow-key movement, Enter to run the highlighted item and focus management matched to the dialog primitive.

### Arc (EgoCX breakdown)
- **Observed:** a calm canvas, a strong sidebar with grouping and mood, clear hierarchy, subtle motion, reduced-motion support, 8px spacing rhythm.
- **Translated:** the grouped desktop index rail (Learn / Assist / Explore / System), the ink "temporary session" ledger, warm paper neutrals in light mode, and the dark aubergine canvas that keeps the same hierarchy.

### Apple HIG (iOS specification)
- **Observed/used:** standard tab-bar navigation, sheets for secondary tasks, safe areas, 44pt touch targets, native permission prompts, Dynamic Type and reduced-motion expectations. The HIG pages themselves were not readable through the text fetcher; see `docs/iOS_DESIGN_SPEC.md` for the separate, future-facing iOS deliverable.

## Design principles distilled

1. **One instrument per screen.** The ink surface carries the active task (inquiry, voice, live session); everything else is quiet paper.
2. **Show the machine's state.** Assistant steps, tool rows, permission prompts, capture badges and loading skeletons are all visible and named.
3. **Colour is a thread, not a paint.** Stage tones and evidence colours always travel with text.
4. **Never imply what the build cannot do.** Every partial or deferred capability is labelled in place: Companion, Live, Models, transcription, collections and the legal drafts.
5. **Warmth without nostalgia.** DM Serif Display + Inter, ivory paper in light mode, aubergine ink in dark mode, fine grain, no gradients or glass effects beyond a restrained scrim.
6. **Keyboard and touch are equal citizens.** ⌘K quick jump, arrow-key tabs, visible focus rings, 44px targets and safe-area-aware bottom tabs.
