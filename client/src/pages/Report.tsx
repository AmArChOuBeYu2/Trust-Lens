import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getInvestigation } from '../lib/api'
import type { InvestigationReport, RiskLevel, Verdict } from '../lib/types'
import {
  AlertOctagon,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Copy,
  ExternalLink,
  HelpCircle,
  PhoneCall,
  Printer,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

export function ReportPage() {
  const { id } = useParams()
  const [report, setReport] = useState<InvestigationReport | null>(null)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [checkedActions, setCheckedActions] = useState<Record<number, boolean>>({})

  useEffect(() => {
    if (!id) return
    getInvestigation(id)
      .then(setReport)
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Could not load this report.')
      })
  }, [id])

  function toggleAction(index: number) {
    setCheckedActions((prev) => ({ ...prev, [index]: !prev[index] }))
  }

  function copyReportLink() {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  if (error) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-20 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-red-100 text-red-600 mb-4">
          <AlertOctagon className="h-8 w-8" />
        </div>
        <h1 className="font-display text-3xl font-bold text-navy">Investigation Report Unavailable</h1>
        <p className="mt-3 text-sm text-muted max-w-md mx-auto">{error}</p>
        <Link
          to="/investigate"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-2.5 text-xs font-semibold text-cream"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Start a New Investigation</span>
        </Link>
      </main>
    )
  }

  if (!report) {
    return (
      <main className="mx-auto max-w-4xl px-5 py-24 text-center">
        <div className="flex flex-col items-center justify-center gap-4">
          <span className="h-10 w-10 border-3 border-teal-bright border-t-transparent rounded-full animate-spin" />
          <h2 className="font-display text-2xl font-bold text-navy">Loading Evidence Report…</h2>
          <p className="text-xs text-muted">Retrieving atomic claim verifications and source references</p>
        </div>
      </main>
    )
  }

  const completedActionsCount = Object.values(checkedActions).filter(Boolean).length
  const totalActionsCount = report.verifyNext.length

  return (
    <main className="mx-auto max-w-5xl px-5 py-10">
      {/* Top Breadcrumb & Share Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-line no-print">
        <Link
          to="/investigate"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-teal transition"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>New Investigation</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={copyReportLink}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-semibold text-navy hover:bg-cream transition shadow-xs"
          >
            {copied ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5 text-muted" />}
            <span>{copied ? 'Link Copied!' : 'Copy Link'}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-semibold text-navy hover:bg-cream transition shadow-xs"
          >
            <Printer className="h-3.5 w-3.5 text-muted" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Primary Report Header */}
      <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-light px-3 py-0.5 text-xs font-semibold tracking-wider text-teal uppercase">
              <Sparkles className="h-3 w-3" />
              Evidence Report {report.demo ? '· Verified Case Study' : '· Live Agent Output'}
            </span>
          </div>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-navy">
            Investigation Findings
          </h1>
          <p className="mt-1 text-xs text-muted">
            Generated on {new Date(report.createdAt).toLocaleString()} · Input Type:{' '}
            <strong className="text-navy uppercase">{report.inputType}</strong> · Case ID:{' '}
            <span className="font-mono">{report.id.slice(0, 18)}</span>
          </p>
        </div>

        {/* Threat Score Card */}
        <RiskScoreCard level={report.riskLevel} score={report.riskScore} />
      </div>

      {/* Emergency Alert Banner if Risk is High */}
      {report.riskLevel === 'high' && (
        <div className="mt-6 rounded-2xl border border-red-300 bg-red-50/90 p-4 text-red-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-red-600 text-white">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-red-700">High Threat Level Detected</p>
              <p className="text-xs text-red-900 mt-0.5">
                Official sources actively contradict the claims in this message. Do not send funds, scan QR codes, or click links.
              </p>
            </div>
          </div>
          <a
            href="tel:1930"
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-red-700 text-white px-4 py-2 text-xs font-bold hover:bg-red-800 transition"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span>Call 1930 Helpline</span>
          </a>
        </div>
      )}

      {/* Original Submitted Input & Executive Summary */}
      <section className="mt-8 rounded-3xl border border-line bg-white p-6 shadow-xs">
        <h2 className="text-xs font-bold uppercase tracking-wider text-muted mb-2">
          Analyzed Input & Executive Summary
        </h2>
        <div className="rounded-2xl bg-cream/70 border border-line/70 p-4">
          <p className="text-sm font-medium text-navy leading-relaxed whitespace-pre-wrap">
            &quot;{report.input}&quot;
          </p>
        </div>

        <div className="mt-4 pt-4 border-t border-line">
          <p className="text-sm text-navy leading-relaxed">
            <strong className="font-bold text-navy">Synthesis:</strong> {report.summary}
          </p>
        </div>

        {report.riskFlags.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-muted">Risk Factors:</span>
            {report.riskFlags.map((flag) => (
              <span
                key={flag}
                className="inline-flex items-center gap-1 rounded-full bg-cream border border-line px-3 py-1 text-xs font-medium text-navy"
              >
                <AlertTriangle className="h-3 w-3 text-gold" />
                <span>{flag}</span>
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Claim-By-Claim Evidence Breakdown */}
      <section className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-xs font-semibold tracking-wider text-teal uppercase">
              Claim-Level Analysis
            </span>
            <h2 className="font-display text-2xl font-bold text-navy">
              Evidence Engine Breakdown
            </h2>
          </div>
          <span className="text-xs text-muted">
            {report.claims.length} claim{report.claims.length === 1 ? '' : 's'} isolated
          </span>
        </div>

        <div className="space-y-5">
          {report.claims.map((claim, idx) => (
            <article
              key={claim.id}
              className="rounded-3xl border border-line bg-white p-6 shadow-xs transition hover:shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-line">
                <div className="flex items-start gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold/20 text-xs font-bold text-gold">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-navy leading-snug">{claim.text}</h3>
                    <p className="mt-1 text-xs text-muted leading-relaxed">{claim.explanation}</p>
                  </div>
                </div>
                <VerdictBadge verdict={claim.verdict} />
              </div>

              {/* Retrieved Sources & Citations */}
              <div className="mt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-muted mb-2">
                  Retrieved Corroborating / Contradicting Evidence:
                </p>
                <div className="grid gap-3">
                  {claim.evidence.map((ev, evIdx) => (
                    <a
                      key={`${ev.url}-${evIdx}`}
                      href={ev.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group rounded-2xl border border-line/80 bg-paper p-4 hover:border-gold hover:bg-cream/20 transition"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-navy group-hover:text-teal transition">
                            {ev.title}
                          </span>
                          <ExternalLink className="h-3 w-3 text-muted group-hover:text-teal" />
                        </div>
                        <VerdictBadge verdict={ev.verdict} size="sm" />
                      </div>
                      <span className="mt-0.5 inline-block text-[11px] font-mono font-medium text-teal">
                        Source: {ev.source}
                      </span>
                      <p className="mt-2 text-xs text-muted leading-relaxed italic bg-white p-2.5 rounded-xl border border-line/50">
                        &quot;{ev.snippet}&quot;
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Human Decision Checklist & Agent Trace */}
      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Human Verification Checklist */}
        <div className="rounded-3xl bg-navy p-6 text-cream shadow-md">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-teal-bright" />
              <h2 className="font-display text-xl font-bold">What You Should Verify</h2>
            </div>
            <span className="text-xs text-gold font-mono">
              {completedActionsCount} of {totalActionsCount} Done
            </span>
          </div>

          <p className="mt-3 text-xs text-cream/70">
            TRUSTLENS empowers human decisions. Check off these safety verification steps before taking any action:
          </p>

          <ul className="mt-4 space-y-3">
            {report.verifyNext.map((actionText, index) => {
              const isChecked = Boolean(checkedActions[index])
              return (
                <li
                  key={actionText}
                  onClick={() => toggleAction(index)}
                  className={`flex items-start gap-3 p-3 rounded-2xl border cursor-pointer transition ${
                    isChecked
                      ? 'border-teal bg-teal/20 text-cream line-through opacity-80'
                      : 'border-white/10 bg-navy-soft/60 text-cream/90 hover:bg-navy-soft'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => {}} // handled by parent onClick
                    className="mt-0.5 h-4 w-4 rounded border-gray-300 text-teal focus:ring-teal"
                  />
                  <span className="text-xs leading-relaxed">{actionText}</span>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Transparent Agent Audit Trace */}
        <div className="rounded-3xl border border-line bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between pb-3 border-b border-line">
            <div className="flex items-center gap-2">
              <Scale className="h-5 w-5 text-teal" />
              <h2 className="font-display text-xl font-bold text-navy">Investigation Trace</h2>
            </div>
            <span className="text-[11px] font-mono text-muted">Audited Pipeline</span>
          </div>

          <ol className="mt-4 space-y-4">
            {report.trace.map((t, idx) => (
              <li key={t.step} className="relative pl-6 border-l-2 border-gold/70 pb-1">
                <span className="absolute -left-[9px] top-0.5 grid h-4 w-4 place-items-center rounded-full bg-gold text-[10px] font-bold text-white">
                  {idx + 1}
                </span>
                <p className="text-xs font-bold text-navy">{t.step}</p>
                <p className="mt-0.5 text-xs text-muted leading-relaxed">{t.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Sources Consulted Directory */}
      <section className="mt-8 rounded-3xl bg-cream/70 border border-line p-6">
        <h2 className="font-display text-xl font-bold text-navy">Sources & Registries Consulted</h2>
        <p className="text-xs text-muted mt-1">
          The autonomous agent cross-referenced official public repositories:
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {report.sourcesConsulted.map((s) => (
            <li key={s.url}>
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-teal hover:text-teal-bright hover:underline"
              >
                <ExternalLink className="h-3 w-3 shrink-0" />
                <span>{s.title}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-6 pt-4 border-t border-line/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
          <p>
            <strong>Investigation Disclaimer:</strong> TRUSTLENS provides evidence-first synthesis. Always confirm with official banks and law enforcement.
          </p>
          <Link
            to="/investigate"
            className="shrink-0 font-bold text-navy hover:text-teal transition"
          >
            Investigate Another Claim →
          </Link>
        </div>
      </section>
    </main>
  )
}

function RiskScoreCard({ level, score }: { level: RiskLevel; score: number }) {
  const isHigh = level === 'high'
  const isMedium = level === 'medium'

  const colorClass = isHigh
    ? 'text-red-700 bg-red-50 border-red-200'
    : isMedium
      ? 'text-amber-700 bg-amber-50 border-amber-200'
      : 'text-emerald-700 bg-emerald-50 border-emerald-200'

  return (
    <div className={`rounded-3xl border p-5 text-right min-w-[200px] ${colorClass}`}>
      <span className="text-[11px] font-bold uppercase tracking-wider block">
        Overall Risk Level
      </span>
      <div className="flex items-center justify-end gap-2 mt-1">
        {isHigh ? (
          <ShieldAlert className="h-6 w-6 text-red-600" />
        ) : isMedium ? (
          <AlertTriangle className="h-6 w-6 text-amber-600" />
        ) : (
          <ShieldCheck className="h-6 w-6 text-emerald-600" />
        )}
        <span className="font-display text-3xl font-bold capitalize">
          {level}
        </span>
      </div>
      <div className="mt-2 flex items-center justify-end gap-2">
        <div className="w-24 bg-black/10 rounded-full h-2 overflow-hidden">
          <div
            className={`h-full rounded-full ${isHigh ? 'bg-red-600' : isMedium ? 'bg-amber-600' : 'bg-emerald-600'}`}
            style={{ width: `${Math.min(100, score)}%` }}
          />
        </div>
        <span className="text-xs font-mono font-bold">{score}/100</span>
      </div>
    </div>
  )
}

function VerdictBadge({ verdict, size = 'md' }: { verdict: Verdict; size?: 'sm' | 'md' }) {
  if (verdict === 'supports') {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-full bg-emerald-100 text-emerald-800 font-bold uppercase tracking-wider ${
          size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-3 py-1 text-xs'
        }`}
      >
        <CheckCircle2 className="h-3 w-3 text-emerald-700" />
        <span>Supports</span>
      </span>
    )
  }

  if (verdict === 'contradicts') {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-full bg-red-100 text-red-800 font-bold uppercase tracking-wider ${
          size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-3 py-1 text-xs'
        }`}
      >
        <AlertTriangle className="h-3 w-3 text-red-700" />
        <span>Contradicts</span>
      </span>
    )
  }

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full bg-amber-100 text-amber-800 font-bold uppercase tracking-wider ${
        size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-3 py-1 text-xs'
      }`}
    >
      <HelpCircle className="h-3 w-3 text-amber-700" />
      <span>Unverified</span>
    </span>
  )
}
