# Upstream

- Repository: https://github.com/emilkowalski/skills
- Commit: `cdc447ac47ade70daa931b5134a56f9ba0b26e95`
- Commit date: 2026-11-29T18:58:00+01:00
- Commit subject: Package skills as a Claude Code plugin (#56)
- License: MIT, © 2026 Emil Kowalski (see [UPSTREAM-LICENSE.md](UPSTREAM-LICENSE.md))

## Copied verbatim

```
skills/animate/                    SKILL.md RECIPES.md
skills/animate-expo/               SKILL.md RECIPES.md
skills/animation-performance/      SKILL.md
skills/animation-vocabulary/       SKILL.md
skills/apple-design/               SKILL.md
skills/ask-emil/                   SKILL.md
skills/ask-sonner/                 SKILL.md API.md
skills/break-ui/                   SKILL.md CATALOG.md
skills/choreograph/                SKILL.md RECIPES.md
skills/emil-design-eng/            SKILL.md
skills/find-animation-opportunities/ SKILL.md
skills/gestures/                   SKILL.md
skills/improve-animations/         SKILL.md AUDIT.md PLAN-TEMPLATE.md
skills/learn-taste/                SKILL.md
skills/mobile-native/              SKILL.md
skills/pick-ui-library/            SKILL.md
skills/prototype/                  SKILL.md PICKER.md
skills/remove-animations/          SKILL.md
skills/review-animations/          SKILL.md STANDARDS.md
skills/write-swift/                SKILL.md
```

29 files, all markdown. Nothing executes and nothing is downloaded, so this is
the simplest possible port: the tree is byte-identical to upstream and the only
host-side work is registration.

Line endings are LF and stay LF: `.gitattributes` marks the tree `-text`, so a
Windows checkout cannot rewrite a byte and the pin reproduces on every platform.

## Written here

- `index.js` — registration, the directory preamble, and the
  `disable-model-invocation` → `modelInvocable: false` mapping.

## Two things that look cosmetic but are not

**Sibling paths.** The skills cross-reference each other with `../x/SKILL.md`
(`animate` → `../pick-ui-library/SKILL.md`, `apple-design` →
`../animation-performance/SKILL.md`, and so on). The bundle therefore keeps the
upstream `skills/` parent directory intact: flattening it, or renaming a
directory, silently strands every cross-reference. `test/plugin.test.mjs`
asserts one of them resolves.

**Non-model-invocable skills.** Five skills carry
`disable-model-invocation: true`: `ask-emil`, `learn-taste`, `pick-ui-library`,
`prototype`, `review-animations`. That maps to `modelInvocable: false` — the
model must not select them on its own. It does **not** make their files
unreadable, which matters because `animate` and `gestures` both tell the model
to read `../pick-ui-library/SKILL.md`. Registration and file access are separate
things and the mapping keeps them separate.

## Syncing

```sh
git -C _research/emil-skills fetch --depth 1 origin main
git -C _research/emil-skills checkout FETCH_HEAD
rm -rf emil-skills-dsh/skills && mkdir -p emil-skills-dsh/skills
cp -r _research/emil-skills/skills/* emil-skills-dsh/skills/
node scripts/check.mjs --update
git -C _research/emil-skills rev-parse HEAD   # update the commit line above
```

Never edit the copied tree in place: the change is lost on the next sync and the
pin fails CI. Upstream accepts fixes in its own repository.

## Known limitations

- **Twenty catalog rows.** That is a lot of description for one session. Narrow
  it with `config.skills` in `cordis.patch.yml`; unknown names throw rather than
  being ignored.
- **`learn-taste` reads Claude Code transcripts.** It mentions
  `~/.claude/projects/<project>/` when the user refers to earlier sessions. In
  DSH those transcripts are not there; the skill still works from the current
  conversation, which is its main input.
- **No `AGENTS.md`.** The upstream repo ships `.claude-plugin` and
  `.codex-plugin` manifests; neither is used here, because DSH registration does
  not read them.

## Hashes

<!-- hashes:begin -->
```
31373774c7eef1d3d9f366b638fa2b722f9c730a98e292cda1aa7df2c2b39a56  skills/animate-expo/RECIPES.md
67e5d2ebe23b3edf52ce9d399532f2ead2bd7eff127919dd1c3bbe489b04dd4d  skills/animate-expo/SKILL.md
129cddcba35dedacd307ef2de7f2c71e6d23efd9c1756dde44168241207581f9  skills/animate/RECIPES.md
4ce49ea635ec175b45552bae070ea07b2d6aa5367047994250c1c095b71c8585  skills/animate/SKILL.md
6481e7a611b54c0d1d229ac3ac516c05648e63aa79de88c0a1bdc5ae2666ab80  skills/animation-performance/SKILL.md
42df33f1583483cc441fcd76693b3399148602705d2e9b8a26665d6b1951cd0b  skills/animation-vocabulary/SKILL.md
7fbacf928637e136da6d475358d0639667a3637ba772f03f8e815bb4c0b86946  skills/apple-design/SKILL.md
b14d6fec27af1ce59e48c5444520c08abc3ae90e93e1843e19ca382512ac6233  skills/ask-emil/SKILL.md
0e0c44a4a28c5f2ceaefc5fb215bf75febe29166066dd502fc7a47ef390c0593  skills/ask-sonner/API.md
4350ebfef0437875de80cc989059900b21ad621ea09f4709cc2917e7dee82d46  skills/ask-sonner/SKILL.md
80522dcc81039bf317bce5adcb7b499e9d9da3c98952abb4dfb34ba6c1c32360  skills/break-ui/CATALOG.md
fb126d176f3b6bf7dfe71f2ae6620ab3dd81e6282c672a1801720055addfce18  skills/break-ui/SKILL.md
c256ff760f42d905b19f97becd2c0caaf40a95b41b49770c973281374c9600cf  skills/choreograph/RECIPES.md
0a6802bb2fd5a3993842d48332b8ab56ae5bab369ffa8700f85f6fcff56b8478  skills/choreograph/SKILL.md
cdbfe467e6c9a4940c3a19e795cecf1ba659378d7412e06c245c6ae49da47da6  skills/emil-design-eng/SKILL.md
331479e0d867f90d637ef3ef1bdbbd38498d144ab493442afdfbc138abc751b4  skills/find-animation-opportunities/SKILL.md
a5eed4d371a44e9e1f530dd266d8ba047dafb6f1a5a4b17b1e4bd842a6c5ed9f  skills/gestures/SKILL.md
90312d201cd8ce7dc8add4147570cd47cdb6c901e9980951d9f7b4851b738524  skills/improve-animations/AUDIT.md
e25250c49937e183cca5bc42a057d9f5407a0cacd30d0aad1a4b6d59d7b2a844  skills/improve-animations/PLAN-TEMPLATE.md
632be90e04261192112571b05abd5708fbb846808a4a7780717ee206daa6c6f6  skills/improve-animations/SKILL.md
d624b8cd475eec24c5dc3f49b0380b56c8dab8399df11b92d7c9685aa8d4d33e  skills/learn-taste/SKILL.md
705e267bc47ea61e4c6f94d121efeebdb994055f482673b8a72f4a0dd62f1968  skills/mobile-native/SKILL.md
23dbdc242132eda133f2fc960267010b326de32351f2b571b8d7de98e396a60d  skills/pick-ui-library/SKILL.md
6c1d7a8d1f34dbc83a2e2068cd49f42107f1d02fb4e80369bb4e978d1e026b8d  skills/prototype/PICKER.md
30def86c5a5a0794a954b2a046d24c847c7129f316d79892abff73d54d79adc0  skills/prototype/SKILL.md
228d98a3d05637f2ff8fc2d1c2bd88c14783c8c901105cac39a7ae24a4d3e408  skills/remove-animations/SKILL.md
9ceb5072ce5d5e51b07efa60817c66d06fc6492b7900b44dff5ff0f8f7bcf188  skills/review-animations/SKILL.md
2d2c28e9fe98dd55a879bafa1684827c812eb31f6b63fe578141d3978ddc664e  skills/review-animations/STANDARDS.md
ad8f3af70b627c165ecd73ecdba49449e35301dd845c397cf813f06582bbdac2  skills/write-swift/SKILL.md
```
<!-- hashes:end -->
