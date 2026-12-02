import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import test from 'node:test'

import { apply, loadSkills, splitFrontmatter, withPreamble } from '../index.js'

/** Bundle root: this file lives in <root>/test/. */
const ROOT = dirname(dirname(fileURLToPath(import.meta.url)))

test('frontmatter: flat values and body', () => {
  const source = ['---', 'name: demo', 'description: one line', '---', '', '# Body', ''].join('\n')
  const { data, body } = splitFrontmatter(source)
  assert.equal(data.name, 'demo')
  assert.equal(body.trim(), '# Body')
})

test('loadSkills: all twenty upstream skills are bundled', () => {
  const names = loadSkills().map((skill) => skill.name)
  assert.equal(names.length, 20, `expected 20 skills, got ${names.length}: ${names.join(', ')}`)
  for (const expected of [
    'animate', 'animate-expo', 'animation-performance', 'animation-vocabulary', 'apple-design',
    'ask-emil', 'ask-sonner', 'break-ui', 'choreograph', 'emil-design-eng',
    'find-animation-opportunities', 'gestures', 'improve-animations', 'learn-taste',
    'mobile-native', 'pick-ui-library', 'prototype', 'remove-animations',
    'review-animations', 'write-swift',
  ]) {
    assert.ok(names.includes(expected), `missing skill: ${expected}`)
  }
})

test('loadSkills: descriptions fit a catalog row', () => {
  for (const skill of loadSkills()) {
    assert.ok(skill.description.length > 40, `${skill.name}: description too short`)
    assert.ok(!skill.description.includes('\n'), `${skill.name}: description spans lines`)
    assert.ok(skill.description.length < 1200, `${skill.name}: description too long for a catalog row`)
    assert.ok(skill.body.trim().length > 200, `${skill.name}: body too short`)
    assert.ok(!skill.body.startsWith('---'), `${skill.name}: frontmatter leaked into the body`)
  }
})

test('loadSkills: disable-model-invocation maps to modelInvocable', () => {
  const byName = new Map(loadSkills().map((skill) => [skill.name, skill]))
  for (const name of ['ask-emil', 'learn-taste', 'pick-ui-library', 'prototype', 'review-animations']) {
    assert.equal(byName.get(name).modelInvocable, false, `${name} should not be model-invocable`)
  }
  assert.equal(byName.get('animate').modelInvocable, true)
  assert.equal(byName.get('choreograph').modelInvocable, true)
})

test('sibling skill references still resolve inside the bundle', () => {
  // The bundle keeps the upstream `skills/` parent directory, so `../x/SKILL.md`
  // from a skill directory lands on the sibling skill. Breaking that layout
  // would silently strand every cross-reference.
  const byName = new Map(loadSkills().map((skill) => [skill.name, skill]))
  const animate = byName.get('animate')
  const target = join(animate.dir, '..', 'pick-ui-library', 'SKILL.md')
  assert.ok(existsSync(target), 'animate -> ../pick-ui-library/SKILL.md no longer resolves')
  assert.ok(animate.body.includes('../pick-ui-library/SKILL.md'))
})

test('withPreamble: names the directory and explains sibling paths', () => {
  const content = withPreamble('# Body', 'C:\\pkg\\skills\\animate')
  assert.ok(content.includes('C:\\pkg\\skills\\animate'))
  assert.ok(content.includes('../choreograph/SKILL.md'))
  assert.ok(content.indexOf('C:\\pkg\\skills\\animate') < content.indexOf('# Body'))
})

test('apply: registers all twenty, and only the allowlisted subset when configured', () => {
  const all = []
  apply({ skills: { register: (skill) => all.push(skill) } })
  assert.equal(all.length, 20)
  for (const skill of all) {
    assert.equal(skill.source, 'emil')
    assert.equal(skill.invocation.userInvocable, true)
    assert.ok(skill.content.includes(join(ROOT, 'skills', skill.name)), `${skill.name}: missing directory preamble`)
  }

  const some = []
  apply({ skills: { register: (skill) => some.push(skill) } }, { skills: ['animate', 'choreograph'] })
  assert.deepEqual(some.map((skill) => skill.name).sort(), ['animate', 'choreograph'])
})

test('apply: an unknown name in the allowlist fails instead of being ignored', () => {
  assert.throws(
    () => apply({ skills: { register: () => {} } }, { skills: ['animate', 'no-such-skill'] }),
    /unknown skill in config: no-such-skill/,
  )
})
