# Avenra Claude Code Toolkit

This toolkit combines reusable skills with carefully selected integrations. It is designed around Avenra's Editorial Intelligence design direction and independent-thinking learning model.

## Included project skills

| Skill | Use |
|---|---|
| `/avenra-design` | Plan visual direction, page hierarchy, components, and interaction patterns. |
| `/avenra-responsive` | Implement and verify mobile, tablet, and desktop layouts. |
| `/avenra-ux-review` | Critique a UI for usability, visual quality, accessibility, and generic AI patterns. |
| `/avenra-learning-experience` | Design the seven-stage learning experience and metacognitive prompts. |
| `/avenra-backend-architecture` | Evaluate backend, Momen, data, security, and privacy decisions. |
| `/avenra-evidence-engineering` | Build source retrieval and evidence provenance with Firecrawl. |
| `/avenra-implementation` | Execute bounded tasks with acceptance criteria and honest test reporting. |

Skills are stored under `.claude/skills/` and are versioned with this repository. Claude Code loads their descriptions and can load the full instructions when relevant or when invoked explicitly.

## Recommended integrations

### 1. Momen plugin — planned
Official setup documented by Momen:
```bash
claude plugin marketplace add momen-tech-org/momen-nocode-plugin
claude plugin install momen-nocode@momen
```
Restart Claude Code and verify the plugin/MCP connection before using it. This is not permission to move all backend responsibilities into Momen. First validate quotas, authentication, data export, security, and API behavior.

### 2. Playwright — recommended for browser QA
Playwright MCP gives an agent structured browser interaction and viewport emulation. The Playwright documentation also notes that `playwright-cli` can be more token-efficient for coding-agent workflows, while MCP is useful for iterative browser exploration.
Official docs: https://playwright.dev/docs/getting-started-mcp

Only install after the app can run locally and the environment has a compatible Node.js version. On a low-memory PC, run one browser session at a time and avoid parallel browser agents.

### 3. Figma plugin — optional
Figma's official Claude Code plugin includes its MCP connection and design workflow skills:
```bash
claude plugin install figma@claude-plugins-official
```
Then authenticate through Claude Code's plugin manager. Use it when there are actual Figma frames, components, or variables to inspect. It does not automatically create a good design; the agent still needs Avenra's design rules and human review.
Official setup: https://help.figma.com/hc/en-us/articles/39888612464151-Claude-and-Figma-Set-up-the-MCP-server

### 4. Mobbin — optional visual research, not a required MCP
Use it as a human-curated reference library if an eligible account is available. Study interaction patterns and information hierarchy; do not copy another product's screen or brand. No Mobbin MCP dependency is assumed in this toolkit.

## Third-party skill candidates to evaluate, not blindly install

- UI Design Skills: https://github.com/svengraziani/ui-design — palettes, typography, component patterns, layout, WCAG 2.2.
- Claude Design Skills: https://github.com/richhemsley3/claude-design-skills — UX research, information architecture, critique, accessibility, and workflow skills.
- Frontend Doctor: https://github.com/MikelMartinC/frontend-doctor — frontend review, responsive behavior, accessibility, and performance.

Review each repository's source, license, recent maintenance, install scripts, permissions, and overlap with this project toolkit before adoption. Prefer copying/adapting a small useful skill over installing several overlapping packs.

## Suggested workflow

1. `/avenra-design` — agree on the page structure and interaction model.
2. `/avenra-learning-experience` — check that the flow develops independent thinking.
3. Implement one bounded feature with `/avenra-implementation`.
4. `/avenra-responsive` — inspect the feature at the documented viewport widths.
5. `/avenra-ux-review` — review screenshots and real behavior; fix high-severity findings.
6. Use `/avenra-backend-architecture` or `/avenra-evidence-engineering` when those systems are involved.

## Reuse across repositories

These skills currently live inside Avenra, so they are project-scoped. To reuse them in every Claude Code project, copy the relevant skill folders into the user-level Claude Code skills directory (commonly `~/.claude/skills/` on macOS/Linux or `%USERPROFILE%\\.claude\\skills\\` on Windows). Keep the Avenra-specific product principles in the project copy; for other projects, adapt the product context rather than carrying Avenra assumptions over unchanged.

## Trust and security

MCP servers and plugins can access external systems and may have meaningful permissions. Install only what is needed, inspect the publisher and requested scopes, authenticate through official flows, and never paste API keys into prompts or commit them to Git. Do not run unreviewed install scripts or enable arbitrary code-execution tools without understanding their effect.
