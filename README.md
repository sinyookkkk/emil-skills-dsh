# emil-skills-dsh

[Emil Kowalski's design-engineering skills](https://github.com/emilkowalski/skills) for DeepSeek
Harness — twenty skills, all pure markdown, nothing to install and nothing to download.

## The skills

| Skill | What it is for |
|---|---|
| `animate` | Build an animation from scratch, deciding in the order that makes it feel right |
| `animate-expo` | The same, for React Native / Expo |
| `review-animations` | Critique existing motion against a standard |
| `improve-animations` | Audit a whole codebase and plan the fixes |
| `find-animation-opportunities` | Hunt for places that should move — and places that should not |
| `remove-animations` | Take motion out without leaving the UI feeling dead |
| `choreograph` | Multi-element entrances, staggers, sequencing |
| `gestures` | Drag, swipe, momentum, dismissal |
| `animation-performance` | Keep motion on the compositor |
| `animation-vocabulary` | The words to describe motion precisely |
| `apple-design` | Apple's design language, translated to the web |
| `mobile-native` | Native-feeling mobile UI |
| `emil-design-eng` | The whole philosophy in one document |
| `break-ui` | Deliberately break a layout to learn where it fails |
| `prototype` | Pick and build the right kind of prototype |
| `pick-ui-library` | Choose a component library instead of hand-rolling |
| `write-swift` | SwiftUI, at the same standard |
| `learn-taste` | Turn a critique into a durable rule |
| `ask-emil` | Router: which skill fits this situation |
| `ask-sonner` | Sonner (toast library) API questions |

Five of them (`ask-emil`, `learn-taste`, `pick-ui-library`, `prototype`, `review-animations`)
carry `disable-model-invocation: true` upstream, which maps to `modelInvocable: false` — the model
will not pick them on its own, but other skills can still tell it to read their files.

## Install

```sh
plugin_manager install_bundle  # target = this directory
```

Twenty catalog rows is a lot for one session. To register only a subset, add a config block to
`cordis.patch.yml`:

```yaml
- insert:
    - id: emil-skills-dsh
      name: 'emil-skills-dsh'
      config:
        skills: ['animate', 'review-animations', 'improve-animations', 'pick-ui-library']
```

An unknown name throws at load rather than being silently dropped.

## Layout

```
index.js          registration, preamble, disable-model-invocation mapping
skills/<name>/    verbatim upstream tree — SKILL.md plus RECIPES/STANDARDS/AUDIT siblings
scripts/check.mjs hash pin against UPSTREAM.md
```

The bundle keeps upstream's `skills/` parent directory on purpose: the skills reference each other
with `../choreograph/SKILL.md` and friends, and flattening the tree would strand every one of those.

## Notes

- 29 files, byte-identical to upstream blobs; `UPSTREAM.md` records the commit and every hash.
- MIT, © 2026 Emil Kowalski. The license travels with the bundle.
- No runtime, no key, no network. This is the cheapest kind of port there is.
