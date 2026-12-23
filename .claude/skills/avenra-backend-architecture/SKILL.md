---
name: avenra-backend-architecture
description: Plan or review Avenra backend, data models, authentication, server boundaries, Momen integration, and privacy/security decisions.
---

# Avenra Backend Architecture

## First principles

- Inspect the actual repository and current Momen capabilities before choosing an implementation.
- Treat `ARCHITECTURE.md` as proposed until validated by a working prototype.
- Prefer the simplest architecture that supports the MVP.
- Do not add authentication, multi-agent orchestration, analytics, or extra services without a demonstrated requirement.

## Momen evaluation checklist

Before depending on Momen, verify current plan and credit limits, authentication and authorization, data model and database behavior, API/GraphQL capabilities, environment separation, export/backup options, rate limits, logs, data retention, privacy terms, and failure behavior.

Use Momen's official plugin/MCP documentation for setup. Do not guess tool names, schemas, endpoints, or capabilities. Inspect the connected tools and official docs.

## Security boundaries

- Admin tokens and privileged credentials stay server-side and out of source control.
- Never expose secrets in browser bundles, logs, screenshots, or generated documentation.
- Validate all client input and AI output at runtime.
- Enforce authorization on the server, not only in the UI.
- Minimize stored student information and define retention before collecting it.
- Explain when student content is sent to an external AI or retrieval provider.
- Avoid logging private reflections or raw student content by default.
- Provide graceful behavior when a provider is unavailable.

## Architecture decision record

For each significant service decision, document:

- requirement being solved;
- alternatives considered;
- costs, quotas, and lock-in;
- data and security implications;
- fallback/export path;
- decision and reason;
- conditions that would trigger reconsideration.

## Implementation

Build one vertical slice at a time. Define the data contract first, implement server boundaries, add validation and error handling, then connect the UI. Test unauthorized, invalid, empty, timeout, and provider-failure cases.
