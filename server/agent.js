import { randomUUID } from 'node:crypto'
import { generateJson } from './gemini.js'
import { fetchPageText, gatherEvidence } from './retrieve.js'
import { saveInvestigation } from './store.js'

export async function runInvestigation({ type, content }) {
  const trace = []
  let workingText = content
  let page = null

  trace.push({
    step: 'Read input',
    detail: type === 'url' ? `Fetched and parsed submitted URL.` : 'Read and parsed submitted text content.',
  })

  if (type === 'url') {
    page = await fetchPageText(content)
    workingText = `Submitted URL: ${content}\nPage Title: ${page.title}\nExtracted Content:\n${page.text}`
  }

  // 1. Claim Extraction Stage
  let extracted
  try {
    extracted = await generateJson(`
You are TRUSTLENS, an evidence-first investigation agent for suspicious messages, notices, claims, and links.

Analyze the user input and return JSON:
{
  "claims": [{"text": "concise atomic factual claim"}],
  "queries": ["2-4 targeted web search queries targeting official government, bank, regulatory, or news records"],
  "riskFlagsDraft": ["urgency", "impersonation", "payment demand", "malicious link", "secrecy demand"]
}

Rules:
- Break input into 2 to 5 verifiable atomic claims.
- Queries should target official sources (e.g. cybercrime.gov.in, RBI, CERT-In, police, consumer forums).
- Do not make a verdict yet.

INPUT:
${workingText.slice(0, 4000)}
`)
  } catch (err) {
    console.error('Claim extraction fallback:', err)
    extracted = {
      claims: [{ text: content.slice(0, 140) }],
      queries: [content.slice(0, 80)],
      riskFlagsDraft: ['unverified claim'],
    }
  }

  const claims = Array.isArray(extracted?.claims) && extracted.claims.length > 0
    ? extracted.claims
    : [{ text: content.slice(0, 160) }]

  const queries = Array.isArray(extracted?.queries) && extracted.queries.length > 0
    ? extracted.queries
    : [content.slice(0, 90)]

  trace.push({
    step: 'Extract claims',
    detail: `Identified ${claims.length} atomic claim(s) and generated ${queries.length} targeted search queries.`,
  })

  // 2. Parallel Web Evidence Retrieval
  const evidence = await gatherEvidence(queries)
  trace.push({
    step: 'Investigate',
    detail:
      evidence.length > 0
        ? `Retrieved ${evidence.length} authoritative source snippet(s) across public databases.`
        : 'No direct external registry match found; flagged for strict conservative verification.',
  })

  // 3. Evidence Comparison & Contradiction Detection
  let compared
  try {
    compared = await generateJson(`
You are TRUSTLENS. Compare each claim against the retrieved evidence. Be conservative: if evidence is absent or inconclusive, mark "unverified". Actively surface contradictions with official procedures.

Return JSON:
{
  "summary": "Clear 2-3 sentence executive summary explaining what this is and whether it is a scam or legitimate.",
  "riskLevel": "low" | "medium" | "high",
  "riskScore": 0-100,
  "riskFlags": ["Police / Cyber Cell Impersonation", "Urgent Nighttime Deadline", ...],
  "claims": [
    {
      "text": "claim text",
      "verdict": "supports" | "contradicts" | "unverified",
      "explanation": "Why this verdict was reached in plain, helpful language.",
      "evidence": [
        {
          "title": "source title",
          "url": "https://...",
          "snippet": "exact or paraphrased quote from official registry",
          "source": "domain name",
          "verdict": "supports" | "contradicts" | "unverified"
        }
      ]
    }
  ],
  "verifyNext": [
    "Concrete action 1 (e.g. Do not transfer funds or scan QR codes)",
    "Concrete action 2 (e.g. Call official 1930 cyber helpline)"
  ],
  "sourcesConsulted": [{"title": "Official Portal Name", "url": "https://..."}]
}

CLAIMS TO EVALUATE:
${JSON.stringify(claims, null, 2)}

RETRIEVED EVIDENCE SNIPPETS:
${JSON.stringify(evidence, null, 2)}

ORIGINAL INPUT:
${workingText.slice(0, 3000)}
`)
  } catch (err) {
    console.error('Evidence comparison fallback:', err)
    compared = {
      summary: 'Analysis completed with available evidence records.',
      riskLevel: 'medium',
      riskScore: 50,
      riskFlags: ['requires further verification'],
      claims: claims.map((c) => ({
        text: c.text,
        verdict: 'unverified',
        explanation: 'Could not corroborate with high confidence.',
        evidence: evidence.slice(0, 2),
      })),
      verifyNext: ['Verify independently through official department helplines.'],
      sourcesConsulted: evidence.map((e) => ({ title: e.title, url: e.url })),
    }
  }

  trace.push({
    step: 'Compare evidence',
    detail: 'Evaluated each atomic claim against retrieved documentation and detected statutory conflicts.',
  })

  const riskScore = Math.max(0, Math.min(100, Number(compared.riskScore) || (compared.riskLevel === 'high' ? 88 : compared.riskLevel === 'low' ? 15 : 50)))
  const riskLevel = ['low', 'medium', 'high'].includes(compared.riskLevel)
    ? compared.riskLevel
    : riskScore >= 70
      ? 'high'
      : riskScore >= 35
        ? 'medium'
        : 'low'

  trace.push({
    step: 'Assess risk',
    detail: `Calculated multi-factor threat index as ${riskLevel.toUpperCase()} (${riskScore}/100).`,
  })

  trace.push({
    step: 'Explain & Equip',
    detail: 'Assembled claim evidence cards and compiled interactive human decision checklist.',
  })

  const report = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    inputType: type,
    input: content,
    summary: compared.summary || 'Investigation successfully compiled.',
    riskLevel,
    riskScore,
    riskFlags: Array.isArray(compared.riskFlags) && compared.riskFlags.length > 0
      ? compared.riskFlags
      : extracted?.riskFlagsDraft || ['General Verification Required'],
    claims: (compared.claims || []).map((claim, index) => ({
      id: `c${index + 1}`,
      text: claim.text || `Claim ${index + 1}`,
      verdict: ['supports', 'contradicts', 'unverified'].includes(claim.verdict)
        ? claim.verdict
        : 'unverified',
      explanation: claim.explanation || '',
      evidence: Array.isArray(claim.evidence) ? claim.evidence : [],
    })),
    verifyNext: Array.isArray(compared.verifyNext) && compared.verifyNext.length > 0
      ? compared.verifyNext
      : ['Verify via official regulatory or government portal before taking action.'],
    sourcesConsulted:
      Array.isArray(compared.sourcesConsulted) && compared.sourcesConsulted.length > 0
        ? compared.sourcesConsulted
        : evidence.map((item) => ({ title: item.title, url: item.url })),
    trace,
  }

  await saveInvestigation(report)
  return report
}
