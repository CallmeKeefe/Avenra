# Implementation Backlog

**Context:** Ready for Phase 1 - Guest Mode MVP with Independent Thinking Mode workflow

## Priority 0: Merge and Deploy ✓

These items are **completed** and ready for merge:
- [x] Build passing (ESLint, TypeScript, Jest, Next.js)
- [x] PR #7 review available (feature/toolkit-and-ai-usage)
- [x] Documentation created: REPOSITORY_AUDIT.md, DEVELOPMENT_STATUS.md

## Priority 1: Post-Merge Production Setup

- [ ] Push `feature/toolkit-and-ai-usage` to `main`
- [ ] Merge PR #7
- [ ] Verify production deployment on Vercel
- [ ] Update `docs/DEVELOPMENT_STATUS.md` with deployment URL

## Priority 2: Core MVP Completion

### Storage (D-006)
- [ ] Finalize storage decision: LocalStorage vs IndexedDB vs Dexie
- [ ] Implement session persistence adapter
- [ ] Add export/delete functionality
- [ ] Update UI to show persistence status

### Testing Gap
- [ ] Add unit tests for persistence layer
- [ ] Add integration tests for stage transitions
- [ ] Add error state tests

## Priority 3: Post-MVP Features (Phase 3)

### AI Integration (D-012)
- [ ] Select AI provider (OpenAI, Anthropic, etc.)
- [ ] Implement server-side adapter
- [ ] Add timeout and error handling

### Evidence Retrieval
- [ ] Implement Firecrawl integration
- [ ] Add provenance tracking
- [ ] Add duplicate detection

## Priority 4: Polish Items

- [ ] Playwright E2E tests (mobile 360px, 768px, 1024px)
- [ ] Accessibility audit (WCAG 2.2 AA)
- [ ] Custom domain configuration
- [ ] Demo recording for Devpost

## Exclusions (Per MVP Scope)

These are **explicitly excluded** from MVP:
- Analytics/tracking (D-013)
- Account system (D-008 guest mode is first-class)
- Voice interaction
- Social features
- Native mobile apps