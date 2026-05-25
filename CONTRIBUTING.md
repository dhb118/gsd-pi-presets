# Contributing a preset

Thank you for sharing a GSD Pi configuration preset.

## Before you submit

1. **No secrets.** Remove API keys, tokens, passwords, and private URLs. The web submit flow redacts common key names but you are responsible for review.
2. **Test locally.** Import your `.preset.md` in GSD Pi Config (desktop or web), then export again to confirm round-trip.
3. **One preset per PR.** Add a single file under `presets/<slug>.preset.md`.

## Manual PR (recommended)

1. Fork this repository.
2. Add `presets/your-slug.preset.md` using the template below.
3. Open a pull request with a short description of who the preset is for.

CI will regenerate `index.json` when the PR merges.

## In-app submit

The [web config editor](https://open-gsd.github.io/gsd-pi-config/) can open a PR for you via GitHub OAuth (requires project maintainers to deploy the submit API).

## File format

Preset files are standard GSD Pi exports: a single YAML frontmatter block containing **only preference keys** (same as **Export** in the desktop app).

```markdown
---
mode: solo
token_profile: balanced
# ... preferences YAML
---
```

Gallery metadata (`title`, `description`, `tags`, `author`) lives in `presets/meta.json` under your slug. CI merges that into `index.json` at the repo root.

## Review

Maintainers check that presets are safe to publish and broadly useful. We may ask for edits or decline presets that embed environment-specific paths or secrets.
