import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { createInvestigation, getDemoInvestigation } from '../lib/api'
import { PRESET_SCENARIOS, type ScenarioPreset } from '../lib/scenarios'
import {
  AlertCircle,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  FileSearch,
  Globe2,
  Image as ImageIcon,
  Key,
  Link as LinkIcon,
  MessageSquare,
  Scale,
  Search,
  ShieldAlert,
  Sparkles,
  Zap,
} from 'lucide-react'

const AGENT_STEPS = [
  { label: 'Reading and tokenizing input', icon: FileSearch },
  { label: 'Extracting atomic claims (Gemini API)', icon: BrainCircuit },
  { label: 'Searching official portals & trusted sources', icon: Globe2 },
  { label: 'Comparing evidence & detecting contradictions', icon: Scale },
  { label: 'Scoring risk & compiling verification checklist', icon: ShieldAlert },
]

const SUSPICIOUS_KEYWORDS = [
  'arrest',
  'cyber cell',
  'aadhaar',
  'upi',
  'immediate',
  'urgently',
  'disconnected',
  'tonight',
  'police',
  'cbi',
  'money-laundering',
  'apk',
  'otp',
  'bonus',
  'telegram',
  'do not tell',
]

export function InvestigatePage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [type, setType] = useState<'text' | 'url' | 'screenshot'>('text')
  const [content, setContent] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [currentStepIndex, setCurrentStepIndex] = useState(0)

  // Load preset from query params if available
  useEffect(() => {
    const presetId = searchParams.get('preset')
    if (presetId) {
      const found = PRESET_SCENARIOS.find((p) => p.id === presetId || p.report.id === presetId)
      if (found) {
        setContent(found.previewText)
        setType('text')
      }
    }
  }, [searchParams])

  // Detect suspicious keywords in real time
  const detectedKeywords = SUSPICIOUS_KEYWORDS.filter((word) =>
    content.toLowerCase().includes(word)
  )

  function loadPreset(preset: ScenarioPreset) {
    setContent(preset.previewText)
    setType('text')
    setError('')
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (type === 'screenshot') {
      setError('Screenshot OCR is scheduled for Phase 2. Please test with text or a URL.')
      return
    }

    if (!content.trim()) {
      setError('Please paste a message or URL first.')
      return
    }

    setError('')
    setBusy(true)
    setCurrentStepIndex(0)

    const timer = window.setInterval(() => {
      setCurrentStepIndex((curr) => (curr < AGENT_STEPS.length - 1 ? curr + 1 : curr))
    }, 1200)

    try {
      const report = await createInvestigation({ type, content: content.trim() })
      navigate(`/report/${report.id}`)
    } catch (err) {
      // If server failed (e.g. offline), fall back to matching preset if available
      const matchedPreset = PRESET_SCENARIOS.find(
        (p) => p.previewText.trim() === content.trim()
      )
      if (matchedPreset) {
        navigate(`/report/${matchedPreset.report.id}`)
        return
      }
      const message = err instanceof Error ? err.message : 'Investigation failed.'
      setError(message)
    } finally {
      window.clearInterval(timer)
      setBusy(false)
    }
  }

  async function openDemoScenario(presetId?: string) {
    setError('')
    setBusy(true)
    try {
      const report = await getDemoInvestigation(presetId)
      navigate(`/report/${report.id}`)
    } catch {
      setError('Could not load the sample report.')
      setBusy(false)
    }
  }

  return (
    <main className="mx-auto max-w-4xl px-5 py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-line">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-light px-3 py-0.5 text-xs font-semibold tracking-wider text-teal uppercase">
            <Sparkles className="h-3 w-3" /> Phase 1 · Text & URL Investigation
          </span>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-navy">
            What should we investigate?
          </h1>
          <p className="mt-1 text-sm text-muted">
            Submit a suspicious notice, SMS, WhatsApp forward, or URL. TRUSTLENS will decompose it into atomic claims, query verified sources, and spotlight contradictions.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openDemoScenario('digital-arrest')}
          className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-gold bg-cream/50 px-4 py-2 text-xs font-semibold text-navy hover:bg-gold/20 transition self-start sm:self-auto"
        >
          <Zap className="h-3.5 w-3.5 text-gold" />
          <span>Load Live Demo</span>
        </button>
      </div>

      {/* Preset Quick-Buttons */}
      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-2.5">
          Or test with a real scenario preset:
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {PRESET_SCENARIOS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              disabled={busy}
              onClick={() => loadPreset(preset)}
              className="text-left rounded-xl border border-line bg-white p-3 hover:border-teal hover:bg-cream/30 transition text-xs group disabled:opacity-60"
            >
              <div className="font-semibold text-navy truncate group-hover:text-teal">
                {preset.title.split(' ')[0]} {preset.title.split(' ')[1]}
              </div>
              <div className="text-[10px] text-muted truncate mt-0.5">
                {preset.tag}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Input Form */}
      <form onSubmit={onSubmit} className="mt-6 rounded-3xl border border-line bg-white p-6 shadow-sm">
        {/* Type Selector */}
        <div className="flex flex-wrap gap-2 pb-5 border-b border-line">
          <button
            type="button"
            onClick={() => setType('text')}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
              type === 'text'
                ? 'bg-navy text-cream shadow-xs'
                : 'bg-cream text-navy hover:bg-line'
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Message / Notice Text</span>
          </button>

          <button
            type="button"
            onClick={() => setType('url')}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
              type === 'url'
                ? 'bg-navy text-cream shadow-xs'
                : 'bg-cream text-navy hover:bg-line'
            }`}
          >
            <LinkIcon className="h-3.5 w-3.5" />
            <span>Suspicious URL / Website</span>
          </button>

          <button
            type="button"
            onClick={() => setType('screenshot')}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
              type === 'screenshot'
                ? 'bg-navy text-cream shadow-xs'
                : 'bg-cream text-navy hover:bg-line opacity-75'
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" />
            <span>Screenshot OCR (Phase 2 Preview)</span>
          </button>
        </div>

        {/* Input Area */}
        <div className="mt-5">
          <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-2" htmlFor="content">
            {type === 'url' ? 'Suspicious URL to Analyze' : 'Paste Raw Text, SMS, or Message'}
          </label>

          {type === 'screenshot' ? (
            <div className="rounded-2xl border-2 border-dashed border-line bg-paper p-8 text-center">
              <ImageIcon className="h-8 w-8 text-muted mx-auto mb-2" />
              <p className="text-sm font-semibold text-navy">Screenshot & Notice OCR is a Phase 2 Feature</p>
              <p className="text-xs text-muted mt-1 max-w-md mx-auto">
                In Phase 2, users will upload photos of fake FIRs, electricity bill circulars, or WhatsApp screenshots. For now, paste the text into the Message tab or select a preset above.
              </p>
              <button
                type="button"
                onClick={() => setType('text')}
                className="mt-4 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-cream"
              >
                Switch to Text Input
              </button>
            </div>
          ) : (
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={type === 'url' ? 3 : 7}
              disabled={busy}
              placeholder={
                type === 'url'
                  ? 'https://verify-electricity-bill.apk-download.net/login...'
                  : 'Paste suspicious message, notice, WhatsApp forward, or email here…'
              }
              className="w-full resize-y rounded-2xl border border-line bg-paper px-4 py-3.5 text-sm font-sans text-ink outline-none ring-teal/30 focus:ring-2 placeholder:text-muted/60 transition"
            />
          )}

          {/* Real-time Threat Keyword Spotter */}
          {detectedKeywords.length > 0 && type !== 'screenshot' && (
            <div className="mt-3 flex flex-wrap items-center gap-1.5 p-3 rounded-xl bg-amber-50/80 border border-amber-200 text-xs">
              <AlertCircle className="h-4 w-4 text-amber-700 shrink-0 mr-1" />
              <span className="font-semibold text-amber-900">Pattern Triggers Detected:</span>
              {detectedKeywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-md bg-amber-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-900"
                >
                  {kw}
                </span>
              ))}
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mt-4 rounded-xl bg-red-50 p-4 border border-red-200 text-xs text-red-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                <span>{error}</span>
              </div>
              <button
                type="button"
                onClick={() => openDemoScenario('digital-arrest')}
                className="shrink-0 font-bold text-red-700 underline hover:text-red-900"
              >
                Open Demo Report Instead →
              </button>
            </div>
          )}

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-line">
            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={busy || type === 'screenshot'}
                className="inline-flex items-center gap-2 rounded-full bg-navy hover:bg-navy-soft text-cream px-7 py-3 text-sm font-semibold shadow-md transition disabled:opacity-50 hover:shadow-lg active:scale-95"
              >
                {busy ? (
                  <>
                    <span className="h-4 w-4 border-2 border-teal-bright border-t-transparent rounded-full animate-spin" />
                    <span>Investigating Claims…</span>
                  </>
                ) : (
                  <>
                    <Search className="h-4 w-4 text-teal-bright" />
                    <span>Run Evidence Investigation</span>
                    <ArrowRight className="h-4 w-4 text-white/70" />
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  setContent('')
                  setError('')
                }}
                className="rounded-full border border-line px-4 py-2.5 text-xs font-semibold text-muted hover:text-navy hover:bg-paper transition"
              >
                Clear
              </button>
            </div>

            <div className="text-xs text-muted flex items-center gap-2">
              <Key className="h-3.5 w-3.5 text-gold" />
              <span>Free sandbox mode available without API key</span>
            </div>
          </div>
        </div>
      </form>

      {/* Live Agent Stepper Visualizer during busy state */}
      {busy && (
        <div className="mt-8 rounded-3xl border border-teal/30 bg-white p-6 shadow-md animate-fade-in">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-line">
            <div className="flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-bright opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-teal" />
              </span>
              <p className="text-xs font-bold text-navy uppercase tracking-wider">
                Autonomous Verification Agent at Work
              </p>
            </div>
            <span className="text-xs font-mono font-semibold text-teal">
              Step {currentStepIndex + 1} of {AGENT_STEPS.length}
            </span>
          </div>

          <div className="space-y-3">
            {AGENT_STEPS.map((step, idx) => {
              const StepIcon = step.icon
              const isPast = idx < currentStepIndex
              const isCurrent = idx === currentStepIndex
              return (
                <div
                  key={step.label}
                  className={`flex items-center gap-3 rounded-2xl border p-3.5 text-xs transition-all ${
                    isCurrent
                      ? 'border-teal bg-teal-light/40 font-semibold text-navy shadow-xs'
                      : isPast
                        ? 'border-line/70 bg-paper text-muted'
                        : 'border-transparent text-muted/50'
                  }`}
                >
                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${
                      isPast
                        ? 'bg-teal text-white'
                        : isCurrent
                          ? 'bg-navy text-cream animate-pulse'
                          : 'bg-cream text-muted'
                    }`}
                  >
                    {isPast ? <CheckCircle2 className="h-4 w-4" /> : idx + 1}
                  </span>
                  <StepIcon className={`h-4 w-4 ${isCurrent ? 'text-teal' : 'text-muted'}`} />
                  <span className="flex-1">{step.label}</span>
                  {isCurrent && (
                    <span className="text-[10px] text-teal font-mono uppercase tracking-wider animate-pulse">
                      Processing...
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Helpful Context Footer */}
      {!busy && (
        <div className="mt-8 rounded-2xl border border-line bg-cream/40 p-4 text-xs text-muted flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            <strong>Transparent Agent Architecture:</strong> TRUSTLENS extracts claims first, queries public records, compares evidence, and presents an audited report.
          </p>
          <a
            href="https://aistudio.google.com/apikey"
            target="_blank"
            rel="noreferrer"
            className="shrink-0 text-teal font-semibold hover:underline"
          >
            Get Gemini API Key ↗
          </a>
        </div>
      )}
    </main>
  )
}
