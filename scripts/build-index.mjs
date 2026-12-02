#!/usr/bin/env node
// Regenerates index.json from the npm registry and the per-plugin metadata in
// plugins/*.json. Run by .github/workflows/index.yml on a schedule and on a
// manual dispatch; also runnable by hand: node scripts/build-index.mjs
//
// The registry is the source of truth for versions and publish times, so a new
// release on npm appears in the index without editing anything here.

import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const registry = process.env.NPM_REGISTRY ?? 'https://registry.npmjs.org'
const site = JSON.parse(readFileSync(join(root, 'site.json'), 'utf8'))

async function packument(name) {
  // The abbreviated packument has no publish times, so ask for the full one.
  const response = await fetch(`${registry}/${encodeURIComponent(name)}`, {
    headers: { accept: 'application/json' },
  })
  if (!response.ok) {
    throw new Error(`registry answered ${response.status} for ${name}`)
  }
  return response.json()
}

function versionsOf(meta, doc) {
  const times = doc.time ?? {}
  const list = Object.keys(doc.versions ?? {})
    .filter((version) => meta.includePrerelease === true || !version.includes('-'))
    .filter((version) => typeof times[version] === 'string')
    .map((version) => ({ version, publishTimestamp: Math.floor(Date.parse(times[version]) / 1000) }))
    .sort((a, b) => b.publishTimestamp - a.publishTimestamp)
  if (list.length === 0) {
    throw new Error(`no publishable versions for ${meta.name}`)
  }
  return list.slice(0, meta.maxVersions ?? 20)
}

function entryOf(meta, versions) {
  const entry = { name: meta.name }
  for (const key of ['title', 'description', 'icon', 'author', 'homepage', 'repository', 'metadata']) {
    if (meta[key] !== undefined) entry[key] = meta[key]
  }
  entry.versions = versions.map(({ version, publishTimestamp }) => ({
    version,
    publishTimestamp,
    source: meta.source ?? { type: 'npm' },
    ...(meta.engines ? { engines: meta.engines } : {}),
  }))
  return entry
}

const files = readdirSync(join(root, 'plugins'))
  .filter((file) => file.endsWith('.json'))
  .sort()

const plugins = []
for (const file of files) {
  const meta = JSON.parse(readFileSync(join(root, 'plugins', file), 'utf8'))
  const doc = await packument(meta.name)
  plugins.push(entryOf(meta, versionsOf(meta, doc)))
}

const index = { format: site.format ?? 1, title: site.title, plugins }
writeFileSync(join(root, 'index.json'), `${JSON.stringify(index, null, 2)}\n`)
console.log(`index.json: ${plugins.length} plugin(s)`)
