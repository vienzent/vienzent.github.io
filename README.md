# vienzent.github.io

## Agent skills

This repository keeps its project-specific agent skills in `.agents/skills/`.
It is the canonical skill directory. `.claude/skills/` is an exact synchronized
mirror for Claude-compatible tooling; neither directory should be independently
edited. Make skill changes only in `.agents/skills/`, then synchronize the
mirror.

`AGENTS.md` contains the repository-wide operating rules, including the
published-content source of truth, approval-material boundaries, validation,
and Git-safety requirements.

`skills-lock.json` records the installed source and content hash for each one;
commit it whenever a skill is updated.

### Synchronizing the mirror

```sh
./scripts/sync-skills.sh
./scripts/check-skills-sync.sh
```

The first command synchronizes `.claude/skills/` from `.agents/skills/` and
removes stale mirror files. The second command fails if the directories differ.

| Skill | What it helps with | Source |
| --- | --- | --- |
| `design-taste-frontend` | Designing distinctive, polished frontend interfaces and avoiding generic UI patterns. | `leonxlnx/taste-skill` |
| `web-design-guidelines` | Reviewing UI, UX, and accessibility against web-interface guidelines. | `vercel-labs/agent-skills` |
| `playwright-cli` | Browser automation through the Playwright CLI, including interactive debugging and tests. | `microsoft/playwright-cli` |
| `webapp-testing` | Repeatable browser-based tests for local web applications. | `anthropics/skills` |
| `web-quality-audit` | Auditing performance, accessibility, SEO, and general web best practices. | `addyosmani/web-quality-skills` |
| `copywriting` | Writing and improving persuasive website and product copy. | `coreyhaines31/marketingskills` |
| `seo-audit` | Diagnosing technical and on-page SEO issues. | `coreyhaines31/marketingskills` |
| `core-web-vitals` | Improving LCP, INP, CLS, and related page-experience metrics. | `addyosmani/web-quality-skills` |

### Updating skills

Re-run the corresponding install command below to fetch the latest version of a
skill, then review and commit the resulting changes (including
`skills-lock.json`).

```sh
npx skills add https://github.com/leonxlnx/taste-skill --skill design-taste-frontend
npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines
npx skills add https://github.com/microsoft/playwright-cli --skill playwright-cli
npx skills add https://github.com/anthropics/skills --skill webapp-testing
npx skills add https://github.com/addyosmani/web-quality-skills --skill web-quality-audit
npx skills add https://github.com/coreyhaines31/marketingskills --skill copywriting
npx skills add https://github.com/coreyhaines31/marketingskills --skill seo-audit
npx skills add https://github.com/addyosmani/web-quality-skills --skill core-web-vitals
```

The `playwright-cli` skill requires the Playwright CLI and a browser. Update or
reinstall those separately when needed:

```sh
npm install -g @playwright/cli@latest
playwright-cli install-browser
```
