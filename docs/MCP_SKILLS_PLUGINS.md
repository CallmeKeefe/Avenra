# Avenra MCP, Skills, and Plugins

**Status (2026-12-29 feature branch):**
- Five versioned first-party learning skills are implemented in `src/lib/learning-skills.ts` and applied in the local inference playground.
- Two first-party plugin bundles are registered in `src/lib/plugins.ts` and consumed by their corresponding UI routes.
- A third-party plugin loader, marketplace, and MCP client/server are **not implemented**. No UI should claim otherwise.

## 1. Skills

A skill is a bounded, versioned learning workflow that shapes how Avenra guides the learner. It is not an external tool and cannot grant permissions.

Current first-party skills:
- Socratic Questioning
- Evidence Evaluation
- Argument Mapping
- Source Verification
- Metacognitive Reflection

Each skill has a stable ID, version, purpose, learning-stage coverage, and inspectable instructions. The registry is statically bundled and covered by unit tests.

Current integration boundary: skills are selectable in the local inference playground. They are not yet a user-selectable mode in the main Companion route. Do not imply otherwise.

Imported third-party skills must remain disabled until their provenance, licence, source, instruction injection risks, permissions, and compatibility can be reviewed. Imported skill text is untrusted data and cannot override Avenra's global safety, privacy, or evidence rules.

## 2. Plugins

The current plugin registry contains two bundled first-party capability packages:

| Plugin | Route | Components |
|---|---|---|
| Local Learning Lab | `/models/local` | Ollama, LM Studio, user-selected text file, first-party learning skills |
| Public Repository Study | `/connectors/github` | Public GitHub repository metadata and README, source-verification and argument-mapping skills |

These are static, reviewed first-party bundles. There is no arbitrary JavaScript loader, remote package installer, third-party extension marketplace, or dynamic plugin execution.

A future plugin SDK should define:
- A versioned manifest and compatibility range.
- Explicit entry points and lifecycle hooks.
- Connector and skill dependencies.
- Permission declarations and consent UI.
- A sandbox boundary and capability-based API.
- Integrity, provenance, licence, and update verification.
- Install, disable, update, rollback, and uninstall flows.
- Automated compatibility and security tests.

Do not introduce third-party code execution in the browser or server until isolation and review are demonstrably adequate.

## 3. MCP

MCP (Model Context Protocol) is distinct from both skills and plugins:
- MCP servers expose tools, resources, and prompts.
- Avenra's skills provide bounded learning workflows.
- Avenra plugins package first-party capabilities.

### Current status

There is currently no MCP client or server implementation in Avenra. Ollama tool calling, LM Studio's MCP features, and Avenra's own skill registry must not be described as proof that Avenra supports MCP.

### SDK compatibility finding

The official TypeScript SDK repository currently documents:
- A v2 stable line using split packages such as `@modelcontextprotocol/client` and `@modelcontextprotocol/server`, implementing the 2026-07-28 specification.
- A v1 maintenance line using `@modelcontextprotocol/sdk`, implementing the 2025-11-25 specification.

The v2 client documentation states TypeScript 6.0 or newer. This repository currently uses TypeScript 5.6. Adding v2 without a deliberate compiler/dependency upgrade and full CI validation would be an avoidable compatibility risk. The v1 line may be a transitional option, but its maintenance horizon and feature requirements must be checked before adoption.

Official references:
- [MCP TypeScript SDK repository](https://github.com/modelcontextprotocol/typescript-sdk)
- [MCP TypeScript client package](https://github.com/modelcontextprotocol/typescript-sdk/tree/main/packages/client)
- [MCP SDK overview](https://modelcontextprotocol.io/docs/2026-07-28/sdk)

### Proposed architecture

1. **MCP client/host:** use the official SDK; prefer Streamable HTTP for remote servers. A hosted Next.js server cannot spawn arbitrary user-local stdio processes.
2. **Optional local bridge:** if stdio MCP servers are required, evaluate a separate user-installed local companion. Do not silently add a desktop agent or shell execution to the web app.
3. **Server registry:** user adds one server at a time; show publisher, endpoint, transport, tools/resources/prompts, version, and requested permissions.
4. **Tool approval:** server and tool are disabled until the learner explicitly approves them. Ask again for consequential write actions.
5. **Data isolation:** do not share full sessions, files, transcripts, or memory with a server by default. Only pass the exact selected context.
6. **Untrusted output:** tool results, resources, prompts, and remote skill text are untrusted. They cannot override system policy or grant new permissions.
7. **Revocation:** disconnect and revoke access immediately; clear in-memory credentials and session state.
8. **Auditability:** record tool name, server, time, permission decision, and outcome without logging private student content by default.

### Security requirements

- No arbitrary shell or filesystem access from the hosted app.
- No localhost port scanning or arbitrary endpoint discovery.
- Validate remote URLs and transport settings; block unsafe schemes and unexpected redirects.
- Protect against SSRF, DNS rebinding, cross-user data access, prompt injection, tool-output exfiltration, and confused-deputy actions.
- Keep OAuth tokens and API secrets server-side or in a properly scoped, user-controlled secure store; never expose them to model context.
- Use per-server and per-tool least-privilege permissions.
- Require confirmation for sending, publishing, modifying, deleting, or sharing data.
- Bound request sizes, tool timeouts, output sizes, concurrency, and retries.
- Test protocol negotiation, cancellation, malformed messages, unauthorized calls, revoked credentials, and server failure.

## 4. Next implementation gates

1. Choose SDK line and prove compatibility with the current Next.js, Node, and TypeScript toolchain.
2. Implement a read-only MCP prototype using public Avenra learning resources only.
3. Add a user-approved MCP server registry and connection lifecycle.
4. Add one narrowly scoped read-only external MCP integration and verify it against a real server.
5. Add tool execution only after permission, data-flow, and injection tests pass.
6. Consider third-party plugins only after the plugin sandbox and supply-chain review exist.

No account, database, OAuth provider, paid service, or persistent connector storage is implicitly approved by this document.
