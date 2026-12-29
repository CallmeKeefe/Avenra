/**
 * Capability-based connector directory.
 *
 * This registry includes implemented, preview, planned, and unavailable
 * integrations. Status and capabilities must reflect tested code, not intent.
 */

export type ConnectorCapability =
  | 'import'
  | 'search'
  | 'read'
  | 'create'
  | 'update'
  | 'delete'
  | 'sync'
  | 'inference'
  | 'download'

export const CONNECTOR_CAPABILITIES: ConnectorCapability[] = [
  'import',
  'search',
  'read',
  'create',
  'update',
  'delete',
  'sync',
  'inference',
  'download',
]

export type ConnectorCategory =
  | 'ai-assistants'
  | 'knowledge'
  | 'documents'
  | 'email'
  | 'communication'
  | 'developer'
  | 'local-ai'

export type ConnectorMethod = 'user-export' | 'file-import' | 'oauth' | 'public-api' | 'local-runtime' | 'mcp-bridge' | 'none'

/** 'preview' = import flow could be built without new backend approval. 'planned' = needs OAuth/approval. 'unavailable' = official APIs do not offer personal-history access. */
export type ConnectorStatus = 'available' | 'preview' | 'planned' | 'unavailable'

export interface Connector {
  id: string
  name: string
  category: ConnectorCategory
  status: ConnectorStatus
  summary: string
  capabilities: ConnectorCapability[]
  method: ConnectorMethod
  permissions: string
  dataTypes: string[]
  lastSync: null
  limitations: string[]
  docUrl?: string
}

export const CONNECTORS: Connector[] = [
  {
    id: 'chatgpt-export',
    name: 'ChatGPT export',
    category: 'ai-assistants',
    status: 'preview',
    summary: 'Import conversations from a ChatGPT data export that you request yourself.',
    capabilities: ['import'],
    method: 'user-export',
    permissions: 'None until you choose an export file. Avenra never signs in to your OpenAI account.',
    dataTypes: ['Conversations you select from your own export'],
    lastSync: null,
    limitations: [
      'User-initiated exports only; no account access and no scraping.',
      'Export formats can change; any importer must be verified against a real sample first.',
      'Nothing is imported without a preview and explicit selection.',
    ],
    docUrl: 'https://help.openai.com/en/articles/7260999-exporting-your-chatgpt-history-and-data',
  },
  {
    id: 'claude-export',
    name: 'Claude export',
    category: 'ai-assistants',
    status: 'preview',
    summary: 'Import conversations from a Claude data export you request from Anthropic.',
    capabilities: ['import'],
    method: 'user-export',
    permissions: 'None until you choose an export file. Avenra never signs in to your Anthropic account.',
    dataTypes: ['Conversations you select from your own export'],
    lastSync: null,
    limitations: [
      'User-initiated exports only.',
      'Export structure can change; parsing must be verified against a real sample first.',
    ],
    docUrl: 'https://support.claude.com/en/articles/9450526-export-your-claude-data',
  },
  {
    id: 'gemini-export',
    name: 'Gemini export',
    category: 'ai-assistants',
    status: 'preview',
    summary: 'Import conversations from a Gemini data export downloaded from Google Takeout.',
    capabilities: ['import'],
    method: 'user-export',
    permissions: 'None until you choose an export file. Avenra never signs in to your Google account.',
    dataTypes: ['Conversations you select from your own export'],
    lastSync: null,
    limitations: [
      'User-initiated exports only.',
      'Unlike the other exports, Google Takeout packages vary; the importer must state exactly what it can read.',
    ],
    docUrl: 'https://support.google.com/gemini/answer/16920332',
  },
  {
    id: 'obsidian-vault',
    name: 'Obsidian Markdown vault',
    category: 'knowledge',
    status: 'preview',
    summary: 'Import selected Markdown folders from an Obsidian vault stored on your device.',
    capabilities: ['import'],
    method: 'file-import',
    permissions: 'Only the folders and files you choose in the file picker.',
    dataTypes: ['Markdown notes', 'Folder structure', 'Frontmatter you select'],
    lastSync: null,
    limitations: [
      'Attachments, embeds and plugin-specific syntax may not import cleanly.',
      'No sync, no background watching, and no vault modification.',
      'Exports remain readable because Obsidian stores notes as Markdown files.',
    ],
    docUrl: 'https://obsidian.md/help/How%20Obsidian%20stores%20data',
  },
  {
    id: 'manual-documents',
    name: 'Manual document import',
    category: 'documents',
    status: 'preview',
    summary: 'Bring in individual Markdown or plain-text files that you select.',
    capabilities: ['import'],
    method: 'file-import',
    permissions: 'Only the files you pick.',
    dataTypes: ['Markdown (.md)', 'Plain text (.txt)'],
    lastSync: null,
    limitations: [
      'No PDF, image, audio or video parsing in V1.',
      'Duplicates are matched by content hash before anything is imported.',
    ],
  },
  {
    id: 'gmail',
    name: 'Gmail',
    category: 'email',
    status: 'planned',
    summary: 'Later: import or search individual emails you choose, after explicit authorisation.',
    capabilities: ['read', 'search'],
    method: 'oauth',
    permissions: 'Minimum Google OAuth scopes for read-only access to selected messages; no sending, no background reading.',
    dataTypes: ['Emails you explicitly select'],
    lastSync: null,
    limitations: [
      'Not implemented. Requires owner approval for OAuth and data retention first.',
      'No inbox-wide import; only selected messages.',
      'Access must be revocable in one click.',
    ],
  },
  {
    id: 'google-drive',
    name: 'Google Drive',
    category: 'documents',
    status: 'planned',
    summary: 'Later: import documents you select from Drive.',
    capabilities: ['import', 'read'],
    method: 'oauth',
    permissions: 'Read-only access to files you select.',
    dataTypes: ['Selected documents'],
    lastSync: null,
    limitations: ['Not implemented; depends on account and connector approval.'],
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'developer',
    status: 'planned',
    summary: 'Later: bring in issues, notes or repositories you choose for project context.',
    capabilities: ['import', 'read'],
    method: 'oauth',
    permissions: 'Read-only access to the repositories you explicitly select.',
    dataTypes: ['Selected issues, notes or repository documents'],
    lastSync: null,
    limitations: ['Not implemented; requires OAuth and connector approval.'],
  },
  {
    id: 'local-text-file',
    name: 'Local text file',
    category: 'documents',
    status: 'available',
    summary: 'Attach one user-selected Markdown or plain-text note to a local model test.',
    capabilities: ['import'],
    method: 'file-import',
    permissions: 'Only the file explicitly selected in the browser file picker; content stays in page memory.',
    dataTypes: ['Markdown (.md)', 'Plain text (.txt)', 'Markdown (.markdown)'],
    lastSync: null,
    limitations: [
      'Maximum 64 KB and 11,500 text characters.',
      'Sent only to the explicitly selected loopback model runtime when the learner runs inference.',
      'No PDF, image, audio or video parsing; no upload to Avenra server; no persistence.',
    ],
  },
  {
    id: 'github-public',
    name: 'GitHub public repositories',
    category: 'developer',
    status: 'available',
    summary: 'Read public repository metadata and README text through the official GitHub API.',
    capabilities: ['read'],
    method: 'public-api',
    permissions: 'Public repository metadata and README only; no OAuth or token.',
    dataTypes: ['Repository metadata', 'README text preview'],
    lastSync: null,
    limitations: [
      'Public repositories only; private repositories and account data are inaccessible.',
      'Subject to GitHub unauthenticated API rate limits.',
      'README is displayed as plain text and treated as untrusted content.',
    ],
    docUrl: 'https://docs.github.com/en/rest/repos/repos',
  },
  {
    id: 'huggingface-mcp',
    name: 'Hugging Face public model search (MCP)',
    category: 'developer',
    status: 'available',
    summary: 'Search public model metadata through the Hugging Face MCP server, delegated to LM Studio.',
    capabilities: ['search', 'read'],
    method: 'mcp-bridge',
    permissions: 'Only the public model_search tool at huggingface.co/mcp; the explicit search query is sent to Hugging Face by LM Studio.',
    dataTypes: ['Public model metadata and search results'],
    lastSync: null,
    limitations: [
      'Requires LM Studio 0.4.0+ with Allow per-request MCPs enabled.',
      'Only the model_search tool is allowlisted; no arbitrary MCP server or tool can be selected.',
      'No private repositories, user files, credentials, or account data are included in the request.',
      'Avenra delegates MCP protocol execution to LM Studio; this is not a generic Avenra MCP host.',
    ],
    docUrl: 'https://lmstudio.ai/docs/developer/core/mcp',
  },
  {
    id: 'ollama-local',
    name: 'Ollama local runtime',
    category: 'local-ai',
    status: 'available',
    summary: 'List installed local models and run streaming text inference on this device.',
    capabilities: ['read', 'inference', 'download'],
    method: 'local-runtime',
    permissions: 'Explicit loopback requests to the Ollama endpoint selected by the learner.',
    dataTypes: ['Installed model identifiers', 'Learner-selected prompt and text context'],
    lastSync: null,
    limitations: [
      'Downloads are initiated through the runtime after explicit user confirmation; the runtime manages model files.',
      'No automatic cloud fallback; local inference is not yet the main Companion provider.',
      'Vision, audio, tool calling and model-specific reasoning are not assumed.',
    ],
    docUrl: 'https://docs.ollama.com/quickstart',
  },
  {
    id: 'lm-studio-local',
    name: 'LM Studio local runtime',
    category: 'local-ai',
    status: 'available',
    summary: 'List locally served models and run streaming text inference on this device.',
    capabilities: ['read', 'inference', 'download'],
    method: 'local-runtime',
    permissions: 'Explicit loopback requests to the LM Studio endpoint selected by the learner; optional token is memory-only.',
    dataTypes: ['Installed model identifiers', 'Learner-selected prompt and text context'],
    lastSync: null,
    limitations: [
      'Downloads are initiated through the runtime after explicit user confirmation; the runtime manages model files.',
      'No automatic cloud fallback; local inference is not yet the main Companion provider.',
      'Vision, audio, tool calling and model-specific reasoning are not assumed.',
    ],
    docUrl: 'https://lmstudio.ai/docs/developer/core/server',
  },
  {
    id: 'discord',
    name: 'Discord',
    category: 'communication',
    status: 'planned',
    summary: 'Later: read only the servers and channels where an approved app or bot has been explicitly authorised.',
    capabilities: ['read'],
    method: 'oauth',
    permissions: 'OAuth scopes and bot permissions granted by a server admin; platform approval where required.',
    dataTypes: ['Messages in authorised channels only'],
    lastSync: null,
    limitations: [
      'No access to personal friend chats, DMs or unapproved servers.',
      'Must respect OAuth scopes, bot permissions and Discord’s platform approval requirements.',
      'Never ask for a Discord password or session token.',
    ],
    docUrl: 'https://docs.discord.com/developers/topics/oauth2',
  },
  {
    id: 'whatsapp-business',
    name: 'WhatsApp Business Platform',
    category: 'communication',
    status: 'unavailable',
    summary: 'Official business messaging API — not a way to import personal WhatsApp conversations.',
    capabilities: [],
    method: 'none',
    permissions: 'No personal chat history is available through this API.',
    dataTypes: [],
    lastSync: null,
    limitations: [
      'The WhatsApp Business Platform is for businesses messaging customers, not for reading a person’s chat history.',
      'Exporting your chat from the app and importing the file yourself is the only honest route in V1.',
      'Never request passwords or session cookies.',
    ],
  },
  {
    id: 'wechat',
    name: 'WeChat',
    category: 'communication',
    status: 'unavailable',
    summary: 'Official accounts and mini-program APIs do not provide personal chat-history access.',
    capabilities: [],
    method: 'none',
    permissions: 'No personal chat history is available through official APIs.',
    dataTypes: [],
    lastSync: null,
    limitations: [
      'Personal conversation history is not available through supported official APIs.',
      'User-selected exports or files are the honest alternative.',
      'Never request passwords or session cookies.',
    ],
  },
]

export function getConnector(id: string): Connector | undefined {
  return CONNECTORS.find((connector) => connector.id === id)
}

export const CONNECTOR_CATEGORY_ORDER: ConnectorCategory[] = [
  'ai-assistants',
  'knowledge',
  'documents',
  'email',
  'communication',
  'developer',
  'local-ai',
]
