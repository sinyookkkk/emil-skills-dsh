/**
 * emil-skills-dsh — Emil Kowalski's design-engineering skills for DeepSeek
 * Harness.
 *
 * Twenty skills, all pure markdown: a SKILL.md plus, for some, one or two
 * sibling files (`RECIPES.md`, `STANDARDS.md`, `AUDIT.md`, `CATALOG.md`,
 * `PICKER.md`, `API.md`, `PLAN-TEMPLATE.md`). Nothing executes, nothing is
 * downloaded, no key is needed — so the tree is copied byte for byte and the
 * only host-side work is registration.
 *
 * Two details matter for behaviour, not just packaging:
 *
 *   1. The skills cross-reference each other with paths like
 *      `../choreograph/SKILL.md`. The bundle keeps the upstream `skills/`
 *      parent directory exactly as it was, so those paths still resolve from
 *      the skill's own directory. The preamble says so once.
 *
 *   2. Five skills carry `disable-model-invocation: true` upstream. That maps
 *      to `modelInvocable: false`: the model must not pick them on its own, but
 *      reading their file — which other skills tell it to do — still works.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

/** Plugin identity shown in loader diagnostics. */
export const name = 'emil-skills-dsh'
/** The skill registry must exist before this plugin activates. */
export const inject = ['skills']

const ROOT = dirname(fileURLToPath(import.meta.url))
const SKILLS_ROOT = join(ROOT, 'skills')
const SOURCE = 'emil'

/** Split YAML frontmatter from a skill file's body. */
export function splitFrontmatter(text) {
  if (!text.startsWith('---')) return { data: {}, body: text }
  const end = text.indexOf('\n---', 3)
  if (end === -1) return { data: {}, body: text }
  const lines = text.slice(3, end).split(/\r?\n/)
  const data = {}
  for (let i = 0; i < lines.length; i += 1) {
    const match = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(lines[i])
    if (match === null) continue
    const key = match[1]
    const inline = match[2].trim()
    if (inline !== '' && !/^[|>][-+]?$/.test(inline)) {
      data[key] = inline.replace(/^["']|["']$/g, '')
      continue
    }
    const block = []
    while (i + 1 < lines.length && (lines[i + 1].trim() === '' || /^[ \t]/.test(lines[i + 1]))) {
      i += 1
      block.push(lines[i])
    }
    while (block.length > 0 && block[block.length - 1].trim() === '') block.pop()
    const indent = Math.min(
      ...block.filter((line) => line.trim() !== '').map((line) => /^[ \t]*/.exec(line)[0].length),
    )
    const dedented = block.map((line) => line.slice(Number.isFinite(indent) ? indent : 0))
    data[key] = (inline.startsWith('>') ? dedented.join(' ') : dedented.join('\n')).trim()
  }
  return { data, body: text.slice(end + 4).replace(/^\s*\n/, '') }
}

/** Collapse a multi-line description into one catalog line. */
function oneLine(text) {
  return text.replace(/\s+/g, ' ').trim()
}

/** Read every bundled skill. */
export function loadSkills(root = SKILLS_ROOT) {
  const skills = []
  for (const entry of readdirSync(root, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const dir = join(root, entry.name)
    if (!statSync(dir).isDirectory()) continue
    const { data, body } = splitFrontmatter(readFileSync(join(dir, 'SKILL.md'), 'utf8'))
    const skillName = (data.name ?? entry.name).trim()
    const description = oneLine(data.description ?? '')
    if (skillName === '') throw new Error(`emil-skills-dsh: skill "${entry.name}" has no name`)
    if (description === '') throw new Error(`emil-skills-dsh: skill "${entry.name}" has no description`)
    if (body.trim() === '') throw new Error(`emil-skills-dsh: skill "${entry.name}" is empty`)
    skills.push({
      name: skillName,
      description,
      body,
      dir,
      modelInvocable: String(data['disable-model-invocation']).toLowerCase() !== 'true',
    })
  }
  return skills.sort((a, b) => a.name.localeCompare(b.name))
}

/** Prefix a skill body with where its files are and how siblings resolve. */
export function withPreamble(body, dir) {
  return [
    `> This skill's files live in \`${dir}\`.`,
    '> Read every file this skill names from that directory. A reference like',
    '> `../choreograph/SKILL.md` is a sibling skill in the same bundle and resolves',
    '> from that directory — read it directly, do not try to invoke it by name.',
    '',
    body,
  ].join('\n')
}

/**
 * Register the bundled skills on the host plane.
 *
 * `config.skills` narrows the set to an explicit allowlist, which is the escape
 * hatch when twenty catalog rows is more context than a session wants.
 */
export function apply(ctx, config = {}) {
  const skills = loadSkills()
  const only = Array.isArray(config.skills) && config.skills.length > 0 ? new Set(config.skills) : null

  if (only !== null) {
    const known = new Set(skills.map((skill) => skill.name))
    for (const wanted of only) {
      if (!known.has(wanted)) throw new Error(`emil-skills-dsh: unknown skill in config: ${wanted}`)
    }
  }

  let registered = 0
  for (const skill of skills) {
    if (only !== null && !only.has(skill.name)) continue
    ctx.skills.register({
      name: skill.name,
      description: skill.description,
      content: withPreamble(skill.body, skill.dir),
      source: SOURCE,
      invocation: { modelInvocable: skill.modelInvocable, userInvocable: true },
    })
    registered += 1
  }

  if (registered === 0) throw new Error('emil-skills-dsh: config.skills matched no bundled skill')
}
