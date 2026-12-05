import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import { runInvestigation } from './agent.js'
import { demoReport } from './demo.js'
import { hasGeminiKey } from './gemini.js'
import { getInvestigation, saveInvestigation } from './store.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.join(__dirname, '.env') })
dotenv.config()
const clientDist = path.resolve(__dirname, '../client/dist')

const app = express()
const port = Number(process.env.PORT) || 8787

app.use(cors({ origin: true }))
app.use(express.json({ limit: '1mb' }))

// Serve static frontend build if present
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist))
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, gemini: hasGeminiKey() })
})

app.get('/api/investigations/demo', async (req, res) => {
  const preset = req.query?.preset || 'digital-arrest'
  const report = demoReport(preset)
  await saveInvestigation(report)
  res.json(report)
})

app.get('/api/investigations/:id', async (req, res) => {
  const report = await getInvestigation(req.params.id)
  if (!report) {
    res.status(404).json({ error: 'Report not found.' })
    return
  }
  res.json(report)
})

app.post('/api/investigations', async (req, res) => {
  const type = req.body?.type === 'url' ? 'url' : 'text'
  const content = String(req.body?.content || '').trim()
  if (!content) {
    res.status(400).json({ error: 'Paste a message or URL to investigate.' })
    return
  }
  if (type === 'url' && !/^https?:\/\//i.test(content)) {
    res.status(400).json({ error: 'Enter a full URL starting with http:// or https://' })
    return
  }
  if (!hasGeminiKey()) {
    res.status(400).json({
      error:
        'Live investigations need a Gemini API key. Add GEMINI_API_KEY to server/.env, or open the sample report instead.',
    })
    return
  }
  try {
    const report = await runInvestigation({ type, content })
    res.json(report)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: err instanceof Error ? err.message : 'Investigation failed.' })
  }
})

// SPA fallback for React client router
if (fs.existsSync(clientDist)) {
  app.get(/^(?!\/api).+/, (_req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'))
  })
}

app.listen(port, () => {
  console.log(`TRUSTLENS Full Stack on http://127.0.0.1:${port}`)
})
