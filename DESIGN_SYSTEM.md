# Avenra Design System — "Field Journal" (Warm Interactive Editorial, v3)

Avenra reads as a quiet, art-directed study journal with a small instrument panel for active work: warm ivory paper in light mode, an aubergine ink canvas in dark mode, muted violet, teal and sand accents. Editorial serif display type carries the voice; Inter handles the interface. Every screen is composed from the same primitives, tokens and variants — including the newest product areas (Companion, Live, Model Library, Knowledge Library, Settings, legal).

Reference research is logged in `docs/REFERENCE_ANALYSIS.md`. The future iOS design is specified in `docs/iOS_DESIGN_SPEC.md`.

## Reference input (summary)

- **Inspected UI/visual references:** (Not Boring) Calculator, Habits, Vibes and Camera; 1Password; Trading Dashboard (Dribbble); Ollama Library and model pages; Raycast; Arc (EgoCX breakdown).
- **Inspected product references:** Wispr Flow features/docs; Gemini Live help article; Refero landing taxonomy.
- **Not accessible (nothing claimed or copied):** Griffin (404), the two X posts, individual Refero screens, Apple HIG page bodies (the iOS spec therefore flags its HIG summary for validation).
- **Borrowed, not copied:** ink instrument surfaces against paper; numbered hairline progress; a single thread of stage colour; calm label-over-value fields; pill filters; honest empty/loading states; keyboard-first quick jump; transparent agent and capture states.

## Brand mark — "The Rising Question"

- **Construction:** an open "A" (two strokes meeting at an apex), a shallow upward arc for the crossbar (an opening page, a rising path) and a dot suspended between apex and arc (the seed of a question). Drawn on a 40×40 grid with a 3.4 stroke and round caps/joins, dot radius 2.5.
- **Meaning:** curiosity (the dot/question), knowledge (the open page/arc), growth (the rising arc), and the "A" of Avenra. No sparkle, robot or gradient.
- **Files (`public/brand/`):** `avenra-mark.svg` (monochrome ink), `avenra-mark-light.svg` (ivory for ink surfaces), `avenra-mark-accent.svg` (ink strokes + violet dot), `avenra-app-icon.svg` (violet tile), `avenra-lockup.svg`, `avenra-wordmark.svg`. Favicon: `src/app/icon.svg`; web manifest: `src/app/manifest.ts`.
- **In product:** `BrandMark` renders the vector inline with `currentColor` strokes and a `fill-accent` dot; `Logo` pairs it with the DM Serif Display wordmark (link to home). `compact` renders the mark alone for tight rails; `tone="light"` inverts it on ink.
- **Rules:** clear space ≈ half the dot diameter × 4; minimum size 20px for the mark, 96px wide for the lockup; never outline, gradient-fill, rotate beyond the 3° hover nudge, or place the ink mark on dark backgrounds.

## Tokens

All colours are HSL channels in `src/app/globals.css`, consumed through Tailwind (`tailwind.config.js`) as `hsl(var(--token))` so opacity works. Five families: ivory paper, aubergine ink, violet, teal, sand. Light tokens live in `:root`; dark tokens in `.dark` on `<html>`.

### Light surfaces & text

| Token | Role |
| --- | --- |
| `--background` | Warm ivory paper canvas (with a fine grain image) |
| `--surface` | Raised paper panel |
| `--surface-muted` | Recessed paper strip, skeleton fills |
| `--sidebar` | Navigation rail / drawer |
| `--background-deep` | Pressed / edge shading |
| `--foreground` | Aubergine-black text |
| `--muted-foreground` | Secondary text (≈ 5.8:1 on ivory) |
| `--border`, `--border-strong` | Hairline rules, stronger dividers |

### Dark theme (`.dark`)

Aubergine ink canvases with ivory text and a lifted violet accent: `--background` 258 22% 9%, `--sidebar` 258 24% 11%, `--surface` 258 20% 14%, `--surface-muted` 258 18% 19%, `--foreground` 40 34% 92%, `--muted-foreground` 40 12% 71%, `--border` 258 14% 25%, `--accent` 258 58% 70% with dark `--accent-foreground` 258 40% 10%, `--accent-strong` 258 80% 85% for links on tints, `--violet-tint` 258 32% 23%, `--teal` 168 52% 64%, `--sand` 34 30% 24%. Ink instrument panels step one level darker (`--ink` 258 30% 5%) so the instrument still reads against the page. Evidence labels, stage tones and `--key-edge` each have dark counterparts. Body text is ≥ 7:1 on `--background`.

- Theme preference: System / Light / Dark, stored in `localStorage` (`avenra-theme`). A pre-paint boot script (`PREFERENCES_BOOT_SCRIPT`) applies it to `<html>` without flash; `suppressHydrationWarning` is set on `<html>`.

### Accents & semantics

| Token | Role |
| --- | --- |
| `--accent`, `--accent-hover`, `--accent-strong` | Muted violet primary / links / emphasis |
| `--accent-foreground` | Paper text on violet |
| `--key-edge` | Lower edge of tactile primary keys (darkens in dark mode) |
| `--violet-tint`, `--violet-soft` | Selection bands, active nav fill, halo rings |
| `--teal`, `--teal-tint` | Evidence / completion accent |
| `--sand`, `--sand-deep` | Layered sheets, planned/preview notices |

`--ink`, `--ink-soft`, `--ink-foreground`, `--ink-muted`, `--ink-line` power the inquiry desk, voice panel, live session board, model/companion callout cards, the tab-session ledger and the legal contact card. Never more than one or two ink surfaces per screen.

### Seven-stage tones and evidence labels

Unchanged from v2: Encounter (violet), Think (deep violet), Attempt (petrol-teal), Investigate (teal), Challenge (ochre), Verify (clay), Reflect (plum), each paired with the stage name. Evidence labels stay exactly **Supported, Contradicted, Mixed / Contested, Insufficient Evidence** with background/text/border triples and always render as text with a tick/check — colour is never the only signal.

### Shape, depth, motion

- Radii: fields/cards 10–16px, cards 18–22px, ink instruments 22–26px, sheets 24px, pills full.
- Shadows: `shadow-paper`, `shadow-desk`, `shadow-lift`, `shadow-soft`, `shadow-key` / `shadow-key-press` / `shadow-key-ink` (tactile primary keys using `--key-edge`).
- Utilities: `.ruled-paper`, `.confidence-range`, `.rise` + `.rise-1/2/3`, `.fade-in`, `.sheet-in` (240ms), `.panel-in` (200ms), `.skeleton-shimmer` (1.6s), `.live-ring` (2.2s), `.no-scrollbar`, `.safe-bottom`.
- Motion timings: press 100–150ms, hover/focus 150–200ms, list/card fade 180–250ms, sheet/slide 200–300ms; opacity and transform only. Reduced motion is honoured both by `prefers-reduced-motion` and by the manual `data-motion="reduced"` attribute (Settings → Accessibility).

## Typography

- Display: **DM Serif Display** — hero, page titles, stage titles, section titles, model names, numerals, legal headings. Tight leading (0.97–1.15).
- Interface: **Inter** — labels, body, navigation, chips, forms. Field labels 13px semibold; helper/caption 12–12.5px; body 15–17.5px with relaxed leading.
- Eyebrows: 11px semibold uppercase with 0.2em tracking and a 24px hairline rule. Mono: `code`/`kbd`, counts, sizes and `tabular-nums`.
- Two families only. Heading classes inherit serif; grouped control labels opt back into sans.

## Component system

**Navigation & shell**

- `AppShell` — desktop index rail grouped Learn / Assist / Explore / System, quick-jump trigger, New inquiry key, theme quick toggle, ink temporary ledger, legal links; mobile masthead with compact theme toggle; five-item bottom tab bar (Overview, Think, Companion, Library, More) with 58px tabs and safe-area padding; "More" drawer listing every destination, theme toggle, ledger and legal links. Active state = violet underline/tick + tint.
- `CommandMenu` — ⌘K / Ctrl+K quick jump (also opened from the sidebar/drawer trigger). Centered dialog with search, `Action` and `Page` groups, arrow keys, Enter to run, active-descendant on the input, focus trapped.
- `VoiceControls` — persistent floating microphone FAB (hidden on `/live`) opening the voice panel; listens for `avenra:open-voice` (used by the Companion composer and command menu).
- `Logo`, `BrandMark`.

**Surfaces & feedback**

- `Dialog` — accessible modal surface with three variants: `panel` (floating corner panel), `sheet` (bottom sheet on mobile / right sheet from `sm`), `dialog` (centered). Focus entry (optional `initialFocus` selector), Tab trapping, Escape, scroll lock, focus restore.
- `Tabs` — horizontal tab strip with roving tabindex, arrow/Home/End keys, optional icons and counts; pairs with `idBase` panel ids.
- `Switch` — labelled `role="switch"` with `aria-checked`, descriptions and planned/disabled notes.
- `Notice` — info / privacy / warning disclosure strip used for every partial or planned capability.
- `Skeleton`, `SkeletonText`, `SkeletonPills` + page-shaped skeletons in `src/components/skeletons/PageSkeletons.tsx` wired into `loading.tsx` for Overview, Think, Investigate, Reflect, workspace/new, workspace/[sessionId], Companion, Live, Models, Library, Preferences, About, Privacy, Terms.
- `PageHeader`, `SectionIntro`, `Badge` (neutral / violet / teal / sand / ink / outline), `EmptyState` (ink or paper), `TemporaryNotice`, `LoadingState`.

**Controls**: `Button` / `buttonStyles` — `primary`, `secondary`, `ghost`, `quiet`, `danger`, `ink`, `dashed`; sizes `sm`, `md`, `lg`, `icon`, `icon-sm`; hover, focus-visible, active/press and disabled states on every variant. `Input`, `Textarea` (`ruled`), `Field`, `OptionCard` (radio cards in Settings).

**Product areas**

- **Learn** (Overview, workspace stages, Investigate, Reflect): unchanged primitives — `InquiryDesk`, `InquiryForm`, `StageJourney`, `StageRail`, `StageFrame`, `ConfidenceSelector`, `ConfidenceMeter`, evidence picker, list/source editors, `ReflectionForm`.
- **Companion** (`/companion`): `CompanionView` (threads held in tab memory, model selector dialog, context attachment chips, starters on ink, composer with Enter-to-send respecting IME composition), `ActivityPanel` (scripted lifecycle preview), `ContextPanel`, inline permission card inside the streamed-reply placeholder, and a non-AI system reply explaining why no answer was generated.
- **Live** (`/live`): `LiveView`, `useCapture` (per-channel state machine), `VideoPreview`, `useAudioLevel` (Web Audio analyser at ~18 fps, quantised). Ink session board lists active channels; three channel cards; transcript empty state; planned assistance; privacy checklist.
- **Models** (`/models`): `ModelsView`, `ModelDetail` sheet, `src/lib/models/catalog.ts` (11 reference models, variants, filters, fit estimate). Browser-reported hardware card, capability/size filter chips, ledger rows with compat badges, disabled download with the planned lifecycle shown as static states.
- **Knowledge Library** (`/library`): search, `Tabs` with counts (All / Sessions / Reflections / Notes / Sources), unified ledger of real session-derived items, inline delete confirmation for sessions, Collections planned card.
- **Settings** (`/preferences`): seven tabs — Appearance (theme radio cards + themed preview), Language, Accessibility (motion radio cards, focus/target notes), Companion & voice (disabled planned controls), Models (status + link), Privacy & data (storage inventory, JSON export, clear sessions with confirmation, visible status), Legal.
- **Legal** (`/privacy`, `/terms`): `LegalView` with bilingual content in `src/lib/legal.ts`, sticky TOC (details on mobile), draft notice, ink contact card, related links.

## Honesty boundaries (design rules)

- Companion: visibly labelled "Preview · no model connected"; sending records the user message and returns a status note, never a fabricated answer; the agent-state walkthrough is marked "Scripted preview" and requires a real permission choice.
- Voice & Live: real browser capture with real permission prompts; nothing is recorded, stored or uploaded; transcription and AI understanding are labelled not connected; every error state (denied, unavailable, busy, insecure, unsupported, ended) has its own copy and retry.
- Models: "Design preview · local runtime not available"; download buttons disabled; no fake progress; compatibility is a rough estimate from browser APIs with a caveat; catalog snapshot dated and linked to source.
- Library: only real session data; temporary vs browser-saved preferences stated; Collections marked planned (D-006).
- Legal: starter documents, not legal advice, stating current implementation facts (no accounts, no analytics, in-memory sessions, localStorage preferences, local capture, open decisions D-006/OQ-1).

## Layout rhythm

- View wrappers: `max-w-[960–1240px]`, `px-4 sm:px-7 lg:px-10/12`, `pt-6 sm:pt-9 lg:pt-11/12`.
- Section spacing: `mt-16 sm:mt-20 lg:mt-28` on Overview; `mt-6/8` between panels on product pages.
- Two-column product layouts (`lg:grid-cols-[minmax(0,1fr)_320px]`) for Companion and Live, stacking on smaller screens. Models and Library keep a single reading column with filter toolbars.

## Interaction & accessibility

- Visible global `:focus-visible` ring plus per-component ring utilities; skip link retained in the root layout.
- Bottom nav height 58px; primary controls ≥ 44px; stage nodes 44px on phones; option cards are full-card labels wrapping native radios.
- Semantic landmarks, labelled nav regions, `aria-current` on active links/steps, `aria-pressed` on filter chips and toggles, `role="status"` for announcements, `role="alert"` for errors, `role="log" aria-live="polite"` for the Companion conversation, `role="meter"` for input levels, `role="dialog" aria-modal="true"` with labelled titles for every floating surface.
- IME-safe Enter handling in the Companion composer (`isComposing` + keyCode 229).
- Session data remains in memory only; preferences (language, theme, motion) stay in `localStorage`. `Permissions-Policy` allows `camera`/`microphone`/`display-capture` for `self` only, and denies geolocation.
- No analytics, cookies or third-party scripts.

## Responsive targets

Verified in this pass at 390×844 (mobile), 749×549 (preview desktop/tablet) and 1366×900 (desktop with sidebar), including dark and light themes, no horizontal overflow at 390px, and keyboard/command-menu flows. Earlier passes additionally checked 300px, 768px, 1280px and 1440px for the learning surfaces.
