import {
  fetchPublicGitHubRepository,
  GitHubConnectorError,
  parsePublicGitHubRepository,
} from '../lib/github-public'

function jsonResponse(value: unknown, status = 200): Response {
  return new Response(JSON.stringify(value), { status, headers: { 'Content-Type': 'application/json' } })
}

describe('public GitHub repository input', () => {
  it('accepts owner/repository and canonical HTTPS URLs', () => {
    expect(parsePublicGitHubRepository('CallmeKeefe/Avenra')).toEqual({
      owner: 'CallmeKeefe',
      repository: 'Avenra',
    })
    expect(parsePublicGitHubRepository('https://github.com/CallmeKeefe/Avenra')).toEqual({
      owner: 'CallmeKeefe',
      repository: 'Avenra',
    })
  })

  it.each([
    'https://github.com.evil.example/owner/repo',
    'http://github.com/owner/repo',
    'https://user:pass@github.com/owner/repo',
    'https://github.com/owner/repo/issues',
    'https://example.com/owner/repo',
    'owner/repo?token=secret',
    'owner/..',
    '../repo',
    'owner/.git',
  ])('rejects non-canonical or unsafe input %s', (value) => {
    expect(() => parsePublicGitHubRepository(value)).toThrow(GitHubConnectorError)
  })
})

describe('public GitHub repository connector', () => {
  it('loads public repository metadata and a plain-text README preview', async () => {
    const readme = '# Avenra\nThink independently.'
    const encoded = btoa(String.fromCharCode(...new TextEncoder().encode(readme)))
    const fetcher = jest
      .fn()
      .mockResolvedValueOnce(
        jsonResponse({
          full_name: 'CallmeKeefe/Avenra',
          name: 'Avenra',
          description: 'Independent learning companion',
          html_url: 'https://github.com/CallmeKeefe/Avenra',
          default_branch: 'main',
          language: 'TypeScript',
          stargazers_count: 3,
        })
      )
      .mockResolvedValueOnce(
        jsonResponse({
          content: encoded,
          encoding: 'base64',
          html_url: 'https://github.com/CallmeKeefe/Avenra/blob/main/README.md',
        })
      )

    await expect(fetchPublicGitHubRepository('CallmeKeefe/Avenra', fetcher)).resolves.toMatchObject({
      fullName: 'CallmeKeefe/Avenra',
      primaryLanguage: 'TypeScript',
      readme,
    })
    expect(fetcher).toHaveBeenNthCalledWith(
      1,
      'https://api.github.com/repos/CallmeKeefe/Avenra',
      expect.objectContaining({ credentials: 'omit', cache: 'no-store' })
    )
    expect(fetcher).toHaveBeenNthCalledWith(
      2,
      'https://api.github.com/repos/CallmeKeefe/Avenra/readme',
      expect.any(Object)
    )
  })

  it('does not attempt private access or send credentials', async () => {
    const fetcher = jest.fn().mockResolvedValue(jsonResponse({}, 404))
    await expect(fetchPublicGitHubRepository('owner/private-repo', fetcher)).rejects.toMatchObject({
      code: 'not_found',
    })
    expect(fetcher.mock.calls[0][1]?.credentials).toBe('omit')
    expect(fetcher.mock.calls[0][1]?.headers).toEqual({
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    })
  })

  it('reports public API rate limits clearly', async () => {
    const fetcher = jest.fn().mockResolvedValue(jsonResponse({ message: 'rate limit' }, 403))
    await expect(fetchPublicGitHubRepository('owner/repo', fetcher)).rejects.toMatchObject({
      code: 'rate_limited',
    })
  })

  it('treats a missing README as an optional absence', async () => {
    const fetcher = jest
      .fn()
      .mockResolvedValueOnce(
        jsonResponse({
          full_name: 'owner/repo',
          name: 'repo',
          html_url: 'https://github.com/owner/repo',
          default_branch: 'main',
          stargazers_count: 0,
        })
      )
      .mockResolvedValueOnce(jsonResponse({ message: 'not found' }, 404))

    await expect(fetchPublicGitHubRepository('owner/repo', fetcher)).resolves.toMatchObject({
      fullName: 'owner/repo',
      readme: null,
      readmeUrl: null,
    })
  })
})
