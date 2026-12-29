# Avenra MCP, Skills, and Plugins

**Status (2026-12-29 feature branch):**
- Five versioned first-party learning skills are implemented in `src/lib/learning-skills.ts` and applied in the local inference playground.
- Two first-party plugin bundles are registered in `src/lib/plugins.ts` and consumed by their corresponding UI routes.
- A restricted, real Hugging Face MCP search is available through LM Studio 0.4.0+ using its ephemeral MCP support.
- A generic Avenra MCP host/client, third-party plugin loader, and marketplace are not implemented.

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

Imported third-party skills must remain disabled until their provenance, licence, source, instruction-injection risks, permissions, and compatibility can be reviewed. Imported skill text is untrusted data and cannot override Avenra's global safety, privacy, or evidence rules.

## 2. Plugins

The current plugin registry contains two bundled first-party capability packages:

| Plugin | Route | Components |
|---|---|---|
| Local Learning Lab | `/models/local` | Ollama, LM Studio, user-selected text file, Hugging Face MCP search, first-party learning skills |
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

### Implemented: restricted Hugging Face MCP bridge

A limited, real MCP execution path is implemented in the Local Learning Lab through LM Studio 0.4.0+:

- Avenra submits a user-entered public model-search query to LM Studio's local `POST /api/v1/chat` endpoint.
- LM Studio performs the MCP connection to the fixed public server `https://huggingface.co/mcp`.
- Avenra allowlists exactly one tool: `model_search`.
- The request sets `store: false` and does not include local file attachments, session history, private account data, or Hugging Face credentials.
- The user sees a disclosure that the query is sent to Hugging Face and must enable "Allow per-request MCPs" in LM Studio.
- Tool-call start/success/failure and streamed response events are surfaced in the UI.

This is a delegated MCP bridge, not a generic Avenra MCP host/client. Avenra does not discover arbitrary MCP servers, accept arbitrary server URLs, expose arbitrary tools, or spawn stdio servers. The feature is unavailable with Ollama and requires LM Studio 0.4.0+.

### SDK compatibility finding for generic MCP support

The official TypeScript SDK repository currently documents:
- A v2 stable line using split packages such as `@modelcontextprotocol/client` and `@modelcontextprotocol/server`, implementing the 2026-07-28 specification.
- A v1 maintenance line using `@modelcontextprotocol/sdk`, implementing the 2025-11-25 specification.

The v2 client documentation states TypeScript 6.0 or newer. This repository currently uses TypeScript 5.6. Adding v2 without a deliberate compiler/dependency upgrade and full CI validation would be an avoidable compatibility risk. The v1 line may be a transitional option, but its maintenance horizon and feature requirements must be checked before adoption.

Official references:
- [MCP TypeScript SDK repository](https://github.com/modelcontextprotocol/typescript-sdk)
- [MCP TypeScript client package](https://github.com/modelcontextprotocol/typescript-sdk/tree/main/packages/client)
- [MCP SDK overview](https://modelcontextprotocol.io/docs/2026-07-28/sdk)
- [LM Studio MCP API support](https://lmstudio.ai/docs/developer/core/mcp)
- [LM Studio chat streaming events](https://lmstudio.ai/docs/developer/rest/streaming-events)

### Security requirements

- No arbitrary shell or filesystem access from the hosted app.
- No localhost port scanning or arbitrary endpoint discovery.
- The implemented MCP server URL and tool name are fixed; do not allow user/model-supplied server URLs or tool names.
- Treat all tool outputs, resources, prompts, and remote instructions as untrusted.
- Require explicit per-server and per-tool permission grants for any future generic integration.
- Never allow a model or MCP server to grant itself permissions.
- Require confirmation for consequential writes.
- Keep user content out of MCP requests unless the user explicitly selects it.
- Keep credentials out of model context, logs, URLs, and client bundles.
- Bound request sizes, tool timeouts, output sizes, concurrency, and retries.

## 4. Next implementation gates

1. Verify the restricted Hugging Face bridge against a real LM Studio 0.4+ runtime and real MCP response.
2. Choose an SDK line and prove compatibility with the current Next.js, Node, and TypeScript toolchain.
3. Implement a read-only MCP prototype using public Avenra learning resources only.
4. Add a user-approved generic MCP server registry and connection lifecycle.
5. Add more tool execution only after permission, data-flow, and injection tests pass.
6. Consider third-party plugins only after the plugin sandbox and supply-chain review exist.

No account, database, OAuth provider, paid service, or persistent connector storage is implicitly approved by this document.
