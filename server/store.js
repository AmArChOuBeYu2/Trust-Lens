import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dataDir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'data')
const dataFile = path.join(dataDir, 'investigations.json')

async function readAll() {
  try {
    return JSON.parse(await readFile(dataFile, 'utf8'))
  } catch {
    return {}
  }
}

export async function saveInvestigation(report) {
  await mkdir(dataDir, { recursive: true })
  const all = await readAll()
  all[report.id] = report
  await writeFile(dataFile, JSON.stringify(all, null, 2))
  return report
}

export async function getInvestigation(id) {
  const all = await readAll()
  return all[id] || null
}
