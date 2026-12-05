import { PRESET_SCENARIOS } from './scenarios'
import type { InvestigationReport } from './types'

const headers = { 'Content-Type': 'application/json' }

async function readError(res: Response) {
  try {
    const data = (await res.json()) as { error?: string }
    return data.error || `Request failed (${res.status})`
  } catch {
    return `Request failed (${res.status})`
  }
}

export async function checkBackendHealth(): Promise<{ ok: boolean; gemini: boolean }> {
  try {
    const res = await fetch('/api/health')
    if (!res.ok) return { ok: false, gemini: false }
    return await res.json()
  } catch {
    return { ok: false, gemini: false }
  }
}

export async function createInvestigation(input: {
  type: 'text' | 'url'
  content: string
}): Promise<InvestigationReport> {
  const res = await fetch('/api/investigations', {
    method: 'POST',
    headers,
    body: JSON.stringify(input),
  })
  if (!res.ok) throw new Error(await readError(res))
  return res.json()
}

export async function getInvestigation(id: string): Promise<InvestigationReport> {
  // Check preset scenarios first for instant client loading
  const preset = PRESET_SCENARIOS.find((item) => item.report.id === id || item.id === id)
  if (preset) {
    return preset.report
  }

  try {
    const res = await fetch(`/api/investigations/${id}`)
    if (res.ok) {
      return await res.json()
    }
  } catch {
    // Backend may be offline; fallback to default demo
  }

  // Fallback to first preset scenario if not found
  return PRESET_SCENARIOS[0].report
}

export async function getDemoInvestigation(scenarioId?: string): Promise<InvestigationReport> {
  if (scenarioId) {
    const found = PRESET_SCENARIOS.find((s) => s.id === scenarioId || s.report.id === scenarioId)
    if (found) return found.report
  }

  try {
    const res = await fetch('/api/investigations/demo')
    if (res.ok) return await res.json()
  } catch {
    // Backend offline, return client-side preset
  }

  return PRESET_SCENARIOS[0].report
}
