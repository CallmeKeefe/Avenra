/**
 * Read-only public GitHub repository connector.
 *
 * This adapter accepts only a GitHub repository identifier or canonical
 * github.com URL. It never accepts API tokens and cannot access private repos.
 */

export interface PublicGitHubRepository {
  fullName: string
  name: string
  description: string | null
  htmlUrl: string
  defaultBranch: string
  primaryLanguage: string | null
  stars: number
  readme: string | null
  readmeUrl: string | null
}

export type GitHubConnectorErrorCode =
  | 'invalid_repository'
  | 'not_found'
  | 'rate_limited'
  | 'unavailable'
  | 'invalid_response'
  | 'readme_too_large'

export class GitHubConnectorError extends Error {
  readonly code: GitHubConnectorErrorCode

  constructor(code: GitHubConnectorErrorCode, message: string) {
    super(message)
    this.name = 'GitHubConnectorError'
    this.code = code
  }
}

function validSegment(value: string, maxLength: number): boolean {
  return value.length > 0 && value.length <= maxLength && /^[A-Za-z0-9._-]+$/.test(value)
}

export function parsePublicGitHubRepository(input: string): { owner: string; repository: string } {
  const value = input.trim()
  let parts: string[]

  if (value.startsWith('https://') || value.startsWith('http://')) {
    let url: URL
    try {
      url = new URL(value)
    } catch {
      throw new GitHubConnectorError('invalid_repository', 'Enter a valid public GitHub repository URL.')
    }
    if (
      url.protocol !== 'https:' ||
      url.hostname.toLowerCase() !== 'github.com' ||
      url.username ||
      url.password ||
      url.search ||
      url.hash
    ) {
      throw new GitHubConnectorError('invalid_repository', 'Only canonical https://github.com/owner/repository URLs are accepted.')
    }
    parts = url.pathname.split('/').filter(Boolean)
  } else {
    parts = value.split('/').filter(Boolean)
  }

  const owner = parts[0] ?? ''
  const rawRepository = parts[1] ?? ''
  const repository = rawRepository.replace(/\.git$/i, '')

  if (
    parts.length !== 2 ||
    !validSegment(owner, 39) ||
    !validSegment(rawRepository, 100) ||
    !repository ||
    owner === '.' ||
    owner === '..' ||
    repository === '.' ||
    repository === '..'
  ) {
    throw new GitHubConnectorError('invalid_repository', 'Enter owner/repository or a public GitHub repository URL.')
  }

  return { owner, repository }
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null
}

async function parseJson(response: Response): Promise<unknown> {
  if (response.status === 404) {
    throw new GitHubConnectorError('not_found', 'This repository is not public or does not exist.')
  }
  if (response.status === 403 || response.status === 429) {
    throw new GitHubConnectorError('rate_limited', 'GitHub denied this request or the public API rate limit was reached.')
  }
  if (!response.ok) {
    throw new GitHubConnectorError('unavailable', `GitHub returned HTTP ${response.status}.`)
  }
  try {
    return await response.json()
  } catch {
    throw new GitHubConnectorError('invalid_response', 'GitHub returned invalid JSON.')
  }
}

function decodeBase64Utf8(value: string): string {
  const binary = atob(value.replace(/\s/g, ''))
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0))
  return new TextDecoder('utf-8', { fatal: false }).decode(bytes)
}

export async function fetchPublicGitHubRepository(
  input: string,
  fetcher: typeof fetch = fetch,
  signal?: AbortSignal
): Promise<PublicGitHubRepository> {
  const { owner, repository } = parsePublicGitHubRepository(input)
  const base = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}`
  const options: RequestInit = {
    method: 'GET',
    mode: 'cors',
    credentials: 'omit',
    cache: 'no-store',
    referrerPolicy: 'no-referrer',
    headers: {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    },
    ...(signal ? { signal } : {}),
  }

  let metadataResponse: Response
  try {
    metadataResponse = await fetcher(base, options)
  } catch {
    if (signal?.aborted) throw new GitHubConnectorError('unavailable', 'The repository lookup was cancelled.')
    throw new GitHubConnectorError('unavailable', 'Could not reach GitHub. Check your connection and try again.')
  }

  const metadata = asRecord(await parseJson(metadataResponse))
  if (
    !metadata ||
    typeof metadata.full_name !== 'string' ||
    typeof metadata.name !== 'string' ||
    typeof metadata.html_url !== 'string' ||
    typeof metadata.default_branch !== 'string' ||
    typeof metadata.stargazers_count !== 'number'
  ) {
    throw new GitHubConnectorError('invalid_response', 'GitHub returned an incomplete repository record.')
  }

  let readme: string | null = null
  let readmeUrl: string | null = null
  try {
    const readmeResponse = await fetcher(`${base}/readme`, options)
    if (readmeResponse.status !== 404) {
      const readmePayload = asRecord(await parseJson(readmeResponse))
      if (typeof readmePayload?.content === 'string' && readmePayload.encoding === 'base64') {
        if (readmePayload.content.length > 700_000) {
          throw new GitHubConnectorError('readme_too_large', 'This README is too large to preview safely.')
        }
        readme = decodeBase64Utf8(readmePayload.content).slice(0, 40_000)
        readmeUrl = typeof readmePayload.html_url === 'string' ? readmePayload.html_url : null
      }
    }
  } catch (error) {
    if (error instanceof GitHubConnectorError && error.code !== 'not_found') throw error
  }

  const language = typeof metadata.language === 'string' ? metadata.language : null
  const description = typeof metadata.description === 'string' ? metadata.description : null

  return {
    fullName: metadata.full_name,
    name: metadata.name,
    description,
    htmlUrl: metadata.html_url,
    defaultBranch: metadata.default_branch,
    primaryLanguage: language,
    stars: metadata.stargazers_count,
    readme,
    readmeUrl,
  }
}
