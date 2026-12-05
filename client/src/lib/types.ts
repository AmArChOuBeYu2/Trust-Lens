export type Verdict = 'supports' | 'contradicts' | 'unverified'

export type RiskLevel = 'low' | 'medium' | 'high'

export type EvidenceItem = {
  title: string
  url: string
  snippet: string
  source: string
  verdict: Verdict
}

export type ClaimResult = {
  id: string
  text: string
  verdict: Verdict
  explanation: string
  evidence: EvidenceItem[]
}

export type InvestigationTraceStep = {
  step: string
  detail: string
}

export type InvestigationReport = {
  id: string
  createdAt: string
  inputType: 'text' | 'url'
  input: string
  summary: string
  riskLevel: RiskLevel
  riskScore: number
  riskFlags: string[]
  claims: ClaimResult[]
  verifyNext: string[]
  sourcesConsulted: { title: string; url: string }[]
  trace: InvestigationTraceStep[]
  demo?: boolean
}
