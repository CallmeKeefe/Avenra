# Avenra Design System — "Field Journal" (Warm Interactive Editorial, v2)

Avenra reads as a quiet, art-directed study journal: warm ivory paper, aubergine ink, muted violet, soft teal and sand. Editorial serif display type carries the voice; Inter handles the interface. The system is component-driven — every screen is composed from the same primitives, tokens and variants.

## Reference input

Design decisions were drawn from these supplied references where they were reachable:

- **Trading Dashboard — Investment Mobile App (Dribbble, Ronas IT)** — inspected (description and artwork via the Dribbble page). Borrowed: per-entity soft gradient identity tiles, pill-filter chips, airy stacked layout, a compact icon-led mobile tab bar, oversized display numerals for primary values.
- **(Not Boring) Calculator** — inspected (godly.design listing + screenshots). Borrowed: the dark "instrument" surface as a stark contrast anchor against the light canvas, sculptural numeral display, tactile keypad-like press states for primary actions, restraint with a single warm accent inside the instrument.
- **(Not Boring) Habits** — inspected (godly.design listing + screenshots). Borrowed: the numbered marker + hairline rule as an editorial progress device, a dark panel with one luminous focal element, a row of progress marks that differentiate done / current / upcoming.
- **(Not Boring) Vibes** — inspected (godly.design listing + screenshots). Borrowed: a restrained multi-hue progression (violet → teal → sand) used only as a thin thread carrying meaning, never as decorative gradients.
- **1Password** — inspected (godly.design listing + screenshots). Borrowed: calm grouping with label-over-value fields, generous touch targets, roomy chip/tag treatment, clear focus on a single primary action.
- **(Not Boring) Camera** — inspected (godly.design listing + screenshots). Borrowed: poster-like type scale and bold caption hierarchy; kept only the confidence of the type, not the playful visuals.
- **Griffin (godly.design)** — could not be inspected (the supplied URL returns a 404).
- **X posts (uixamjad, desdivj)** — could not be inspected (X returned no accessible content).

Where a reference was unreachable, nothing was claimed or copied from it.

## Tokens

All colors are HSL channels in `src/app/globals.css`, consumed through Tailwind (`tailwind.config.js`) as `hsl(var(--token))` so opacity works. Five families: ivory paper, aubergine ink, violet, teal, sand.

### Surfaces & text

| Token | Role |
| --- | --- |
| `--background` | Warm ivory paper canvas (also has a fine grain image) |
| `--surface` | Raised paper panel |
| `--surface-muted` | Recessed paper strip, skeleton fills |
| `--sidebar` | Navigation rail / drawer |
| `--background-deep` | Pressed/edge shading |
| `--foreground` | Aubergine-black text |
| `--muted-foreground` | Secondary text (≈ 5.8:1 on ivory) |
| `--border`, `--border-strong` | Hairline rules, stronger dividers |

### Accents

| Token | Role |
| --- | --- |
| `--accent`, `--accent-hover`, `--accent-strong` | Muted violet primary / links / focus |
| `--accent-foreground` | Paper text on violet |
| `--violet-tint`, `--violet-soft` | Selection bands, active nav fill, halo rings |
| `--teal`, `--teal-tint` | Evidence / completion accent |
| `--sand`, `--sand-deep` | Warm layered sheets, secondary warmth |

### Ink instrument

`--ink`, `--ink-soft`, `--ink-foreground`, `--ink-muted`, `--ink-line`. Used for the inquiry desk, recent-sessions empty panel, library empty state, limit asides, the tab-session ledger and the reflection nudge. Never more than one or two per screen.

### Seven-stage tones

A single thread runs from violet through teal and sand and returns to deep plum. Each stage owns one tone, used for small identity marks (node numerals, rules, index pills) and always paired with the stage name:

| Stage | Token |
| --- | --- |
| Encounter | `--stage-encounter` (violet 44% 46%) |
| Think | `--stage-think` (deep violet 36% 40%) |
| Attempt | `--stage-attempt` (petrol-teal 42% 30%) |
| Investigate | `--stage-investigate` (teal 46% 27%) |
| Challenge | `--stage-challenge` (ochre 58% 34%) |
| Verify | `--stage-verify` (clay 50% 36%) |
| Reflect | `--stage-reflect` (plum 30% 30%) |

### Evidence labels

`--evidence-supported-*`, `--evidence-contradicted-*`, `--evidence-mixed-*`, `--evidence-insufficient-*` (background, text, border triples). Labels are always rendered as text with a check mark; color is never the only signal.

### Shape, depth, motion

- Small fields and cards: 10–16px radius. Ink panels: 22–26px. Pills: full.
- `shadow-paper` (paper panels), `shadow-desk` (ink instrument), `shadow-key` / `shadow-key-press` / `shadow-key-ink` (tactile primary keys — a 3px solid lower edge that compresses on press), `shadow-soft`.
- `.ruled-paper`: 28px ruled baseline for notebook textareas; `.confidence-range`: custom violet thumb and track.
- `.rise` with `.rise-1/2/3` staggered entrance; `.fade-in` for stage changes. All neutralised by `prefers-reduced-motion`.

## Typography

- Display: **DM Serif Display** — hero, page titles, stage titles, section titles, large numerals, source index pills. Tight leading (0.97–1.15), slight negative tracking.
- Interface: **Inter** — labels, body, navigation, chips. Field labels 13px semibold; helper/caption 12.5px; body 15–17.5px with relaxed leading.
- Eyebrows: 11px semibold uppercase with `0.2em` tracking and a 24px hairline rule.
- Two families only. Heading classes inherit serif; grouped control labels opt back into sans explicitly.

## Component system

Generated from `src/components`:

- **Navigation**: `AppShell` — desktop index rail (numbered nav, utility links, ink tab ledger), mobile masthead, five-item bottom tab bar (Overview, Think, Investigate, Library, More), and the "More" drawer containing Reflect, Preferences, About, New inquiry. Active state = violet underline/tick + tint.
- **Layout**: `PageHeader`, `SectionIntro`, `Badge` (neutral / violet / teal / sand / ink / outline), `EmptyState` (ink or paper), `LoadingState` skeleton, `TemporaryNotice` (hairline footnote or compact).
- **Buttons**: `Button` / `buttonStyles` — variants `primary` (tactile violet), `secondary` (paper key), `ghost`, `quiet`, `danger`, `ink`, `dashed` (add-item affordance); sizes `sm`, `md`, `lg`, `icon`, `icon-sm`. Every variant has hover, focus-visible, active/press and disabled states.
- **Forms**: `Field` (label / optional marker / helper), `Input`, `Textarea` with `ruled` variant, `InquiryForm` with `paper` / `ink` tones and `onCreated` adoption, `InquiryDesk` (the ink hero surface with stacked paper sheets), `ConfidenceSelector` (large numeral, band chip, range + numeric input), `ConfidenceMeter` (then/now comparison bars with delta), `EvidenceLabelPicker`, `ListEditor`, `NotesEditor`, `SourceListEditor` (research index cards with cycling tone rule, ruled excerpt in serif italic).
- **Learning**: `StageJourney` (editorial itinerary: connected seven-column index on wide screens, ruled spine below; honours current and completed stages), `StageRail` (workspace navigation: compact seven-node rail on phones, labeled rail from `sm`; completion comes from recorded stage data), `StageFrame` (stage index numeral watermark, margin prompt card on wide screens, collapsible prompts on smaller screens, Back / Continue footer), `ReflectionForm` (one journal sheet split by hairlines).
- **Identity**: `Logo` wordmark with violet stop.

Views: `OverviewView`, `ThinkView`, `InvestigateView`, `ReflectView`, `LibraryView`, `PreferencesView`, `NewInquiryView`, `AboutView`, plus the workspace stages in `src/app/workspace/[sessionId]/`.

## Layout rhythm

- View wrapper: `max-w-[1120–1180px]`, `px-4 sm:px-7 lg:px-12`, `pt-6 sm:pt-9 lg:pt-12`.
- Section spacing: `mt-16 sm:mt-20 lg:mt-28` on Overview, `mt-9` between a section intro and its content.
- Editorial composition over cards: triptych of practices separated by hairlines, ledger rows for sessions, source index cards with a 3px tone rule, a single journal sheet for reflection.
- Mixed radii: squared hairline-ledger surfaces next to round ink instrument panels so not everything reads as a rounded rectangle.

## Interaction & accessibility

- Visible global `:focus-visible` ring plus per-component ring utilities; skip link retained in the root layout.
- Bottom nav height 58px; primary controls ≥ 44px; stage nodes are 44px-high buttons on phones.
- Semantic landmarks, labelled nav regions, `aria-current` on active links/stages, `aria-pressed` on evidence labels, `role="status"` loading announcements, `role="alert"` for errors.
- The reduced-motion media query neutralises `.rise`, `.fade-in`, smooth scrolling and transitions.
- Session data remains in memory only; AI disclosure and manual-source disclosures are unchanged and visible.

## Responsive targets

Verified at 300px, 390px, 768px, 1280px and 1440px. Mobile is treated as a primary surface: bottom tabs, compact stage rail, collapsed prompts, full-width tactile keys and no horizontal overflow at 300px.
