# Avenra — Connector Capabilities

**Status:** Design-only. No connector is authorised, connected or able to import. `/connectors` is a labelled prototype reading the same registry as this document (`src/lib/connectors.ts`). **Approval gate:** D-020 (OAuth, scopes, imported-data retention) and D-018 (accounts/storage) are Proposed.

**Capability vocabulary (only these seven labels):** Import · Search · Read · Create · Update · Delete · Sync.
Only capabilities genuinely offered by an official API for **personal content** are listed. No connector in this phase claims Sync, Create, Update or Delete.

## 1. Capability matrix

| Provider | Category | Method | Capabilities (V1 target) | Data it could provide | Permissions that would be requested | Honest limits / notes | Official docs |
|---|---|---|---|---|---|---|---|
| ChatGPT export | AI assistants | User-initiated export | **Import** | Conversations the user selects from their export | None until the user picks a file; Avenra never signs in to OpenAI | No account access, no scraping; export formats change and parser must be verified on real samples; preview & explicit selection required | [OpenAI data export](https://help.openai.com/en/articles/7260999-exporting-your-chatgpt-history-and-data) |
| Claude export | AI assistants | User-initiated export | **Import** | Conversations selected from a Claude export | None until file chosen; never signs in to Anthropic | Same as above | [Anthropic data export](https://support.claude.com/en/articles/9450526-export-your-claude-data) |
| Gemini export | AI assistants | User-initiated export | **Import** | Conversations selected from a Google Takeout export | None until file chosen; never signs in to Google | Takeout package layouts vary; importer must declare exactly what it can parse | [Gemini data export](https://support.google.com/gemini/answer/16920332) |
| Obsidian Markdown vault | Knowledge | User-selected files | **Import** | Markdown notes, folder structure, selected frontmatter | Only folders/files chosen in the picker | Attachments, embeds and plugin-specific syntax may not import; no sync, no vault modification; notes are portable Markdown | [How Obsidian stores data](https://obsidian.md/help/How%20Obsidian%20stores%20data) |
| Manual document import | Documents | User-selected files | **Import** | Markdown (.md) and plain text (.txt) | Only files picked | No PDF/image/audio/video parsing in V1; duplicates detected by content hash | — |
| Gmail | Email | OAuth (planned) | **Read, Search** | Only messages the user explicitly selects | Minimum read-only Google OAuth scopes for selected messages; no sending | Not implemented; requires owner approval for OAuth & retention; no inbox-wide import; one-click revoke required | — |
| Google Drive | Documents | OAuth (planned) | **Import, Read** | Selected documents | Read-only access to chosen files | Not implemented; depends on account/connector approval | — |
| GitHub | Developer | OAuth (planned) | **Import, Read** | Selected issues, notes or repository documents | Read-only access to chosen repositories | Not implemented; requires OAuth + approval | — |
| Discord | Communication | OAuth/bot (planned) | **Read** | Messages only in authorised servers/channels | OAuth scopes + bot permissions granted by a server admin; platform approval where required | **No access to personal friend chats/DMs or unapproved servers**; must respect scopes, permissions and approval; never request passwords/session tokens | [Discord OAuth2](https://docs.discord.com/developers/topics/oauth2) |
| WhatsApp Business Platform | Communication | None | **None** | — | No personal chat history is available via this API | The business messaging API is for businesses messaging customers, not reading a person's chat history; the honest alternative is the user exporting their chat in-app and importing the file themselves; never request passwords or session cookies | — |
| WeChat | Communication | None | **None** | — | No personal chat history is available via official APIs | Official accounts/mini-program APIs do not provide personal conversation access; user-selected exports/files are the only honest route; never request passwords or cookies | — |

Legend: **preview** = import flow could be designed without new backend approval; **planned** = requires OAuth/approval; **unavailable** = official APIs do not offer personal-history access.

## 2. Data minimisation rules

- Default: import **only what the learner selects**. Never import an entire inbox, message history, contact list or private conversation just because a connector exists.
- Never collect provider passwords, session cookies or access tokens through custom forms.
- Official APIs and documented export files only; no scraping, no session replay, no hidden background collection.
- Do not use connector content to train external models; do not send imported content to Companion unless the learner explicitly selects it as context.
- Source provenance is kept for every imported record (provider, original id/timestamp where available, file hash, import date).
- Revoking a connection and deleting imported data are separate, both one-click and clearly explained.

## 3. Planned import flow (any future connector)

1. Choose a provider. 2. Read what permissions it would need. 3. User initiates the import. 4. Preview the available data. 5. Select individual records. 6. See what will be imported. 7. Confirm. 8. Import with visible progress. 9. Review results and errors. 10. Correct or delete imported data.

Technical requirements before a real importer: parse untrusted files in an isolated, size-limited way; preview without executing embedded content; detect duplicates; store imported records separately from learner-authored writing; include source links; hard-delete on request; explain what could not be parsed.

## 4. What is deliberately absent in this build

- No OAuth app, client id/secret, redirect route or token storage.
- No file upload/import handler; no server endpoint for connectors.
- No "Connect" button that claims success; the prototype's controls are disabled and labelled.
- No Gmail/Drive/GitHub/Discord/WhatsApp/WeChat implementation. Gmail/Drive/GitHub/Discord are listed only as design targets; WhatsApp Business and WeChat are explicitly marked **unavailable** for personal chat history.

## 5. Approval checklist (D-020)

- [ ] Owner selects which connector(s) to approve and for what exact capabilities.
- [ ] OAuth scopes minimised and documented; redirect/callback design and token storage reviewed.
- [ ] Retention period and deletion propagation designed and tested.
- [ ] Child-privacy / sensitive-data review completed.
- [ ] Parser isolation and duplicate handling evidenced with tests.
- [ ] Privacy page and consent copy updated; revocation UI tested.
- [ ] Imported records visibly distinguished from learner-authored content.
