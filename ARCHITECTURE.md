# Architecture

## Status
Proposed architecture. Update this document when implementation decisions are validated.

## Application shape
Build one responsive Next.js web application with modular services. Do not begin with a multi-agent system or separate native applications.

## Proposed layers
1. **Presentation:** accessible pages, forms, session stages, evidence panels, and reflection views.
2. **Workflow/domain:** typed learning-session state, stage transitions, validation, and feedback rules.
3. **AI service:** server-only model calls with structured input/output validation.
4. **Evidence service:** source retrieval, URL metadata, passages, citations, and provenance.
5. **Persistence:** local-first session storage for the initial prototype; no account system required for the first demo.

## Proposed routes
- / — product landing page.
- /workspace/new — start a thinking session.
- /workspace/[sessionId] — active learning session.
- /history — locally saved sessions.
- /about — purpose, limitations, privacy, and AI transparency.

Routes may change after the first tested prototype.

## Domain concepts
A learning session should represent the topic or claim, initial position and rationale, initial confidence, questions and assumptions, sources inspected, evidence notes, counterarguments, final position and rationale, final confidence, reflection, unresolved questions, timestamps, and workflow stage.

Use explicit TypeScript types and validate untrusted model output at runtime.

## AI boundary
- AI calls must happen server-side.
- Never put provider secrets in client bundles.
- Treat model output as untrusted input.
- Validate structured responses before rendering.
- Provide timeout, retry, and failure states.
- Do not fabricate citations or claim a source was checked when it was not.
- Keep prompts stage-specific and ask for student thinking before giving away answers where appropriate.

## Evidence boundary
A source result should include, where available, canonical URL, title and publisher, publication date, retrieval date, relevant excerpt, relevance, and limitations.

If reliable retrieval cannot be implemented within the MVP, show a transparent manual-source workflow rather than fake search results.

## Privacy and security
Minimize collected data. Explain external processing before sending student content to providers. Avoid logging student reflections or secrets. Do not introduce background recording or surveillance. Treat student reflections as potentially sensitive. Do not add analytics or third-party trackers without a clear need and disclosure.

## Quality gates
Type checking, linting, relevant unit tests, manual critical-path testing, responsive checks, keyboard accessibility, failure and empty states, and updated documentation/AI contribution records.