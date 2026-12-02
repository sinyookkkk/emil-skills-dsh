# Changelog

## 0.1.0

- First release. Ports `emilkowalski/skills` at
  `cdc447ac47ade70daa931b5134a56f9ba0b26e95`.
- Registers all 20 skills. The vendored tree keeps upstream's `skills/` parent
  directory so cross-references like `../choreograph/SKILL.md` still resolve.
- Maps `disable-model-invocation: true` (5 skills) to `modelInvocable: false`.
- `Config.skills` narrows registration to an allowlist; unknown names throw.
- `node --test`: 8/8. Hash pin: 29 files, all byte-identical to upstream blobs.
