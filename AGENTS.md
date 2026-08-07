# Repository Guidance

This repository is a static GitHub Pages portfolio. Public HTML files are the
source of truth for published content.

## Content and approvals

- Content awaiting approval must use one locked canonical file in the separate
  private portfolio repository.
- Approval PDFs, UI previews, research reports, and contracts are review
  artifacts, never content sources.
- Never replace public case-study content with approval-document summaries.
- Preserve the shared portfolio case-study pattern and its first-person
  narrative.
- Client-specific and confidential details must not be published.
- Do not change public content without explicit human approval.

## Design and composition direction

Use Editorial Engineering for clear engineering narrative and evidence-led long-form pages. Use Conservative Evolution for the existing dark and emerald visual identity, navigation, buttons, typography, and restrained surfaces. Use Architecture Focus only for safe, generalized diagrams that communicate approved technical information.

Do not publish placeholder, vague substitute, simplified denied, hidden denied, or no-index denied case studies. During final approved composition, remove every denied, withdrawn, or explicitly excluded case-study route, card, link, adjacent-navigation reference, sitemap entry, and metadata reference. A pending case study is not automatically deleted from the current uncommitted working tree.

## Reconstruction and validation boundaries

Reconstructed visuals must use synthetic content and intentionally differ from the actual product. Do not expose production architecture, private identifiers, confidential data, or a close reproduction of the original application appearance.

Browser, Playwright, accessibility, SEO, performance, and web-quality work remain in this repository. Private canonical previews must use disposable paths outside both repositories.

“All case-study decisions are known” means every proposed detailed case study is approved, approved with conditions, denied, withdrawn, or explicitly excluded by Vienzent.

## Git and validation safety

Do not stage, commit, push, deploy, merge, rebase, switch branches, install
packages, or rewrite history unless explicitly requested. Do not commit, push,
merge, deploy, or publish before all case-study decisions are known, final
composition is reviewed, and explicit final authorization is received.

Run the applicable validation commands before handoff:

```sh
npm run test:browser
git diff --check
git status --short
```

## Skills

Use the applicable project skills for design, browser validation,
accessibility, SEO, and performance work. Skills support implementation and
review; they do not override approved copy.

`.agents/skills/` is the canonical skill directory. `.claude/skills/` is an
exact synchronized mirror and must not be edited independently.
