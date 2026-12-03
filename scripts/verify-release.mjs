#!/usr/bin/env node
// Fails when a published workspace package version is missing from the registry.
// Changesets reports a publish as successful even when the registry never stored
// the version, so the release workflow runs this check after `changeset publish`.

import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const registry = (process.env.npm_config_registry ?? 'https://registry.npmjs.org/').replace(/\/$/, '')
const attempts = Number(process.env.VERIFY_ATTEMPTS ?? 30)
const delayMs = Number(process.env.VERIFY_DELAY_MS ?? 10000)

async function readPackages() {
    const entries = await readdir(path.join(root, 'packages'), { withFileTypes: true })
    const packages = []

    for (const entry of entries) {
        if (!entry.isDirectory()) continue

        const manifest = JSON.parse(
            await readFile(path.join(root, 'packages', entry.name, 'package.json'), 'utf8')
        )

        if (manifest.private === true || manifest.version === '0.0.0') continue

        packages.push({ name: manifest.name, version: manifest.version })
    }

    return packages
}

async function isPublished({ name, version }) {
    const url = `${registry}/${name.replace('/', '%2f')}/${version}`
    const response = await fetch(url, { headers: { accept: 'application/json' } })

    if (response.status === 200) return true
    if (response.status === 404) return false

    throw new Error(`${name}@${version}: registry responded with ${response.status}`)
}

const packages = await readPackages()
let missing = packages

for (let attempt = 1; attempt <= attempts; attempt += 1) {
    missing = []

    for (const pkg of packages) {
        if (!(await isPublished(pkg))) missing.push(pkg)
    }

    if (missing.length === 0) {
        console.log(`Verified ${packages.length} published package versions on ${registry}.`)
        process.exit(0)
    }

    if (attempt < attempts) await sleep(delayMs)
}

console.error(`Missing from ${registry}:`)
for (const { name, version } of missing) console.error(`  ${name}@${version}`)
process.exit(1)
