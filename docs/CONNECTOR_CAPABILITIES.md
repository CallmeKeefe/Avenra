# Avenra — Connector Capabilities

**Status (current-main integration branch, 2026-12-29):** The connector directory distinguishes code-implemented previews, runtime-verified integrations, planned integrations, and unavailable integrations. Live local-runtime and browser verification is still pending. Working connectors are user-initiated and do not require an Avenra account. OAuth, private-account access, background sync, and persistent imported records remain disabled. D-020 still governs future OAuth and imported-data retention; D-018/D-006 still govern accounts and persistence.

## 1. Capability vocabulary

Import · Search · Read · Inference · Download · Create · Update · Delete · Sync.

A capability is shown only when the corresponding code path exists. "Preview" means code and automated tests exist but real external/runtime verification is pending. "Available" requires the real user-initiated path to be verified in a supported environment; it does not imply background access, continuous sync, or persistent storage.

## 2. Connector matrix

| Provider | Status | Method | Capabilities | Data available | Permission boundary | Limitations |
|---|---|---|---|---|---|---|
| Local text file | Available | User-selected browser file | Import | One Markdown or plain-text file attached to a local-model test | Only the file selected by the learner | 64 KB and 11,500-character limits; no PDF/media parsing; no server upload or persistence |
| GitHub public repositories | Preview | Official public API | Read | Public repository metadata and README text | No OAuth or token; public repository only | Unauthenticated API rate limits; no private repo, account, private issue, or write access |
| Hugging Face public model search (MCP) | Preview | Restricted MCP via LM Studio | Search, Read | Public model metadata returned by the model_search tool | Fixed server huggingface.co/mcp; only model_search allowed; query sent to Hugging Face | Requires LM Studio 0.4.0+ and Allow per-request MCPs; no arbitrary server/tool, no files or private context |
| Ollama local runtime | Preview | Explicit loopback runtime | Read, Inference, Download | Installed model IDs, learner-selected text prompt, user-approved model pull | Loopback endpoint only; no remote host, no token | Avenra asks the runtime to pull models; runtime manages files; not yet the main Companion provider; text only |
| LM Studio local runtime | Preview | Explicit loopback runtime | Read, Inference, Download | Installed model IDs, learner-selected text prompt, user-approved catalogue or Hugging Face repository download | Loopback endpoint only; optional token remains in page memory | LM Studio performs downloads; not yet the main Companion provider; text only |
| ChatGPT export | Preview | User-initiated export | Import (design target) | Conversations selected from a user export | No account sign-in | Parser is not yet implemented/verified against a real export |
| Claude export | Preview | User-initiated export | Import (design target) | Conversations selected from a user export | No account sign-in | Parser is not yet implemented/verified against a real export |
| Gemini export | Preview | User-initiated export | Import (design target) | Conversations selected from a Google Takeout export | No account sign-in | Export layouts vary; parser is not implemented |
| Obsidian Markdown vault | Preview | User-selected files | Import (design target) | Markdown notes and selected frontmatter | User-selected files only | Folder import and attachment handling are not implemented |
| Manual documents | Preview | User-selected files | Import (design target) | Broader document imports | User-selected files only | The implemented local text-file path is limited to the local model test; general document library import is not implemented |
| Gmail | Planned | OAuth | Read, Search (target) | Selected messages | Minimum read-only scopes required | No OAuth app or token handling; requires D-020 review |
| Google Drive | Planned | OAuth | Import, Read (target) | Selected documents | Selected files only | No OAuth app or import handler; requires D-020 review |
| GitHub private repositories | Planned | OAuth | Read (target) | Selected private repository material | Selected repositories only | No OAuth app; public GitHub connector does not access private data |
| Discord | Planned | OAuth/bot | Read (target) | Messages in explicitly authorised servers/channels | Approved scopes and server permissions | No personal friend chats or DMs; no implementation |
| WhatsApp Business Platform | Unavailable for personal history | None | None | — | Official API does not provide personal chat history | Do not claim it can import personal conversations |
| WeChat | Unavailable for personal history | None | None | — | Official APIs do not provide personal chat history | User-selected file exports are a separate future path |

Official references:
- [GitHub REST API — repositories](https://docs.github.com/en/rest/repos/repos)
- [Ollama quickstart](https://docs.ollama.com/quickstart)
- [LM Studio local API server](https://lmstudio.ai/docs/developer/core/server)
- [OpenAI data export](https://help.openai.com/en/articles/7260999-exporting-your-chatgpt-history-and-data)
- [Anthropic data export](https://support.claude.com/en/articles/9450526-export-your-claude-data)
- [Gemini data export](https://support.google.com/gemini/answer/16920332)
- [Discord OAuth2](https://docs.discord.com/developers/topics/oauth2)

## 3. Data minimisation and trust rules

- The learner initiates every import or connector request.
- No inbox-wide, message-history-wide, contact-list, or background collection.
- Never collect provider passwords, session cookies, or personal access tokens through custom forms.
- No connector content is automatically sent to Companion or a cloud provider.
- Local model requests go directly to an explicitly configured loopback runtime.
- Public GitHub README content is rendered as plain text, never executed or trusted as instructions.
- Imported content is untrusted input. It must not override Avenra's safety, privacy, or evidence rules.
- No analytics, tracking, or hidden sync.

## 4. What is still absent

- OAuth applications, redirect/callback routes, and credential storage.
- Private GitHub, Gmail, Drive, Discord, and other account connectors.
- Background sync, scheduled imports, and persistent connector history.
- General document-library import and PDF/media parsing.
- Generic Avenra MCP host/client and arbitrary MCP server management. A single restricted Hugging Face MCP bridge via LM Studio is implemented.
- Third-party plugin code loading or public plugin marketplace.

## 5. Approval and release gates

- [ ] Verify local runtime adapters against installed Ollama and LM Studio servers.
- [ ] Run all connector unit tests and CI.
- [ ] Verify public GitHub API behaviour, rate-limit handling, and README size limits.
- [ ] Test file import limits and ensure selected content never reaches Avenra's server.
- [ ] Review browser CORS and local-network permission behaviour on supported browsers.
- [ ] For OAuth connectors: owner approval, minimal scopes, token security, retention/deletion, child-privacy review, and revocation UX.
- [ ] For persistent imports: approve D-006/D-018 and document export, retention, and deletion.
- [ ] For MCP: select a compatible official SDK and implement protocol, permission, and tool-isolation tests before claiming support.
