# Repository structure

This document describes the current source tree and the rules for extending it. It is not a proposal to move every existing file.

## Top-level layout

```text
.
├── .claude/             # Project-specific agent instructions and skills
├── .devcontainer/       # Reproducible Codespaces development environment
├── .github/             # CI, issue templates, and pull-request templates
├── .vscode/             # Shared editor extension recommendations
├── docs/                # Product, research, architecture, QA, and contributor docs
├── public/              # Static assets served by Next.js
├── src/
│   ├── app/             # App Router routes, layouts, loading, and error boundaries
│   ├── components/      # Shared UI and product-area components
│   ├── hooks/           # Reusable React hooks
│   ├── lib/             # Domain logic, adapters, and infrastructure clients
│   ├── types/           # Shared TypeScript types
│   └── __tests__/       # Jest unit tests
├── AI_USAGE.md          # AI contribution disclosure
├── ARCHITECTURE.md      # System architecture and boundaries
├── DECISIONS.md         # Accepted and proposed decisions
├── DESIGN_SYSTEM.md     # Visual and interaction standards
├── README.md            # Project overview and entry point
└── package.json         # Scripts and dependencies
```

## Source responsibilities

### `src/app`

Owns route composition and Next.js-specific concerns. Keep `page.tsx` files thin: load route data, enforce route-level requirements, and compose a view. Put reusable interface logic in components and domain behavior in `src/lib`.

### `src/components`

Contains shared interface primitives at the top level (buttons, fields, dialogs, navigation, and page headers) and product-area components in named subdirectories such as `arena/`, `companion/`, `detective/`, `ledger/`, and `stage/`.

Check for an existing primitive before adding a new shared component. Avoid near-duplicates with slightly different styling.

### `src/lib`

Contains framework-light domain logic and service adapters. Keep pure functions separate from network, database, authentication, and provider integrations. Avoid turning `utils.ts` into a catch-all. Name modules after the domain they own.

The active V1 runtime has no authentication provider or server database client. Authentication and persistent-memory routes are disabled. `src/lib/db/index.ts` stores learning sessions in browser IndexedDB on the current device; its in-memory fallback is limited to non-browser tests/rendering. D-006 accepts this local-only implementation. Do not add accounts, server database clients, persistent personal memory, or sync until the relevant product and privacy decisions are separately approved.

### `src/hooks` and `src/types`

Keep reusable React hooks in `src/hooks`. Put shared domain and API types in `src/types`; keep feature-specific types close to the feature when they are not shared.

### `src/__tests__`

Group Jest tests by the module or domain they exercise. Test pure transformations, validation, permission boundaries, failure behavior, and important state transitions. Unit tests do not replace browser, accessibility, or live-provider verification.

## Naming and implementation conventions

- React components and component files: PascalCase (for example, `ThinkingLedger.tsx`).
- Hooks: `useX` naming (for example, `useAudioLevel.ts`).
- Non-component TypeScript modules: kebab-case (for example, `companion-route.ts`).
- Tests: `*.test.ts` or `*.test.tsx`.
- Routes: Next.js App Router conventions with lowercase route segments.
- Use the existing `@/*` alias for imports from `src`.
- Keep components focused; extract domain logic when it can be tested independently.
- Validate untrusted input at server boundaries. Never trust client-provided identity, permissions, or model identifiers.
- Keep secrets and privileged provider calls on the server.
- Prefer existing dependencies and platform APIs over adding packages for small utilities.
- Make empty, loading, error, and disabled states explicit.
- Preserve keyboard operation, visible focus, semantic labels, and reduced-motion support.

## Future organization

The current route/component/library separation is adequate for the present prototype. If a domain becomes large enough to justify a feature-first layout, migrate it incrementally with a documented import map and tests. Do not perform broad file moves solely for aesthetics; stable imports and clear ownership are more valuable than an artificial folder count.
