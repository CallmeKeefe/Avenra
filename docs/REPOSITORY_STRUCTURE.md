# Repository structure

This document describes the implemented source tree and file ownership. It is not a proposal to move every existing file.

## Top-level layout

<pre>
.
├── .claude/             Project-specific agent instructions and skills
├── .devcontainer/       Codespaces environment
├── .github/             CI and contribution templates
├── docs/                Product, research, engineering, QA, and hackathon docs
├── public/
│   ├── brand/           Logo, mark, and wordmark SVG assets
│   └── workers/         Browser-local model and speech workers
├── scripts/             Browser smoke-test scripts
├── src/
│   ├── app/              Next.js App Router pages and layouts
│   ├── components/       Shared UI and product-area components
│   ├── hooks/            Reusable React hooks
│   ├── lib/              Learning logic, local models, storage, and adapters
│   ├── types/            Shared TypeScript types
│   └── __tests__/        Jest unit and regression tests
├── AI_USAGE.md           AI contribution disclosure
├── ARCHITECTURE.md       Current runtime architecture and boundaries
├── DECISIONS.md          Accepted and proposed decisions
├── DESIGN_SYSTEM.md      Visual and interaction standards
├── README.md             Project entry point
└── package.json          Scripts and dependencies
</pre>

## Source responsibilities

### <code>src/app</code>

Owns route composition and Next.js-specific concerns. Keep page files focused on route-level composition; put reusable interface logic in components and domain behaviour in <code>src/lib</code>.

### <code>src/components</code>

Contains shared interface primitives and product-area components. Check for an existing primitive before adding a new shared component. Avoid near-duplicates with slightly different styling.

### <code>src/lib</code>

Contains framework-light domain logic and service adapters: learning-session state, evidence labels, Thinking Ledger derivation, local Companion prompt construction, model catalogues, storage adapters, and preferences. Keep pure functions separate from browser and network boundaries.

The V1 session repository persists browser sessions in IndexedDB. It does not provide account identity, cloud storage, or cross-device sync.

### <code>public/workers</code>

Contains browser worker entry points for model and speech tasks. Workers should own CPU-heavy inference work so the UI can remain responsive.

### <code>src/hooks</code> and <code>src/types</code>

Keep reusable React hooks in <code>src/hooks</code>. Put shared domain types in <code>src/types</code>; keep feature-specific types near their feature when they are not shared.

### <code>src/__tests__</code>

Group Jest tests by the module or domain they exercise. Test pure transformations, validation, permission boundaries, failure behaviour, and important state transitions. Unit tests do not replace browser, accessibility, or live-device verification.

## Naming and implementation conventions

- React components and component files: PascalCase.
- Hooks: <code>useX</code> naming.
- Non-component TypeScript modules: kebab-case.
- Tests: <code>*.test.ts</code> or <code>*.test.tsx</code>.
- Routes: Next.js App Router conventions with lowercase route segments.
- Use the existing <code>@/*</code> alias for imports from <code>src</code>.
- Keep components focused; extract domain logic when it can be tested independently.
- Validate untrusted input at server boundaries. Never trust client-provided identity, permissions, or model identifiers.
- Keep secrets out of browser bundles and Git history.
- Make empty, loading, error, and disabled states explicit.
- Preserve keyboard operation, visible focus, semantic labels, and reduced-motion support.

## Future organization

The current route/component/library separation is adequate for the project. If a domain becomes large enough to justify a feature-first layout, migrate it incrementally with an import map and tests. Do not perform broad file moves solely for aesthetics; stable imports and clear ownership matter more than an artificial folder count.
