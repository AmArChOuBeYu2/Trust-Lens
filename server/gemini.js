import dotenv from 'dotenv'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.join(__dirname, '.env') })

const MODELS = [
  'gemini-3.8-flash',
  'gemini-3.5-flash',
  'gemini-3.5-flash-lite',
  'gemini-flash-lite-latest',
]

function apiKey() {
  return process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || ''
}

export function hasGeminiKey() {
  const key = apiKey().trim()
  if (!key) return false
  return !/^your_gemini_api_key_here$/i.test(key)
}

export async function generateJson(prompt) {
  const key = apiKey().trim()
  if (!key) {
    throw new Error('GEMINI_API_KEY is missing. Add it to server/.env to run live investigations.')
  }

  let lastError = 'Gemini request failed.'
  for (const model of MODELS) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 15000)

    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`
      const res = await fetch(url, {
        signal: controller.signal,
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: 'application/json',
          },
        }),
      })

      const data = await res.json()
      if (!res.ok) {
        lastError = data?.error?.message || lastError
        console.warn(`[Gemini] Model ${model} returned ${res.status}:`, lastError)
        continue
      }

      const text = data?.candidates?.[0]?.content?.parts?.map((part) => part.text || '').join('') || ''
      return parseJson(text)
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err)
      console.warn(`[Gemini] Request to ${model} failed:`, lastError)
    } finally {
      clearTimeout(timer)
    }
  }

  throw new Error(`All Gemini models failed: ${lastError}`)
}

function parseJson(text) {
  const cleaned = text.replace(/^```json\s*|\s*```$/g, '').trim()
  try {
    return JSON.parse(cleaned)
  } catch {
    const start = cleaned.indexOf('{')
    const end = cleaned.lastIndexOf('}')
    if (start >= 0 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1))
    }
    throw new Error('The model did not return valid JSON.')
  }
}
