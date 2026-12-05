import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PRESET_SCENARIOS, type ScenarioPreset } from '../lib/scenarios'
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  Eye,
  FileSearch,
  Fingerprint,
  Flame,
  Globe2,
  Scale,
  Search,
  Shield,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  Zap,
} from 'lucide-react'

const stats = [
  {
    value: '20.4M',
    label: 'Cybercrime Incidents',
    subtext: 'CERT-In reported cases surged from 15.9M to 20.4M.',
    icon: Flame,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
  },
  {
    value: '1.24L',
    label: 'Digital-Arrest Extortions',
    subtext: 'Reported through India’s National Cyber Crime Portal in 2024.',
    icon: ShieldAlert,
    color: 'text-red-600',
    bg: 'bg-red-50',
  },
  {
    value: '₹11,158 Cr',
    label: 'Citizen Wealth Saved',
    subtext: 'Recovered via the national 1930 fraud reporting pipeline by June 2026.',
    icon: ShieldCheck,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
  },
]

const pipelineSteps = [
  {
    number: '1',
    name: 'User Input',
    desc: 'Paste suspicious message, URL, or notice',
    icon: Search,
  },
  {
    number: '2',
    name: 'Claim Extraction',
    desc: 'Decomposes input into atomic factual claims',
    icon: BrainCircuit,
  },
  {
    number: '3',
    name: 'Research Agent',
    desc: 'Searches official registries & trusted databases',
    icon: Globe2,
  },
  {
    number: '4',
    name: 'Evidence Engine',
    desc: 'Tags claims as Supported, Contradicted, or Unverified',
    icon: Scale,
  },
  {
    number: '5',
    name: 'Risk Analysis',
    desc: 'Scores urgency, impersonation, and payment coercion',
    icon: AlertTriangle,
  },
  {
    number: '6',
    name: 'Human Review',
    desc: 'User inspects source citations & transparent audit logs',
    icon: UserCheck,
  },
  {
    number: '7',
    name: 'Final Report',
    desc: 'Actionable guidance, evidence badges, and next checks',
    icon: CheckCircle2,
  },
]

const agentLifecycle = [
  {
    step: '01',
    title: 'Extract Atomic Claims',
    subtitle: 'No broad summaries',
    body: 'Isolates individual factual assertions (e.g. sender identity, monetary request, deadline) so each can be independently validated.',
    icon: FileSearch,
  },
  {
    step: '02',
    title: 'Investigate Trusted Sources',
    subtitle: 'Zero hallucinations',
    body: 'Queries verified portals like cybercrime.gov.in, CERT-In, PIB Fact Check, and regulatory gazettes instead of guessing.',
    icon: Globe2,
  },
  {
    step: '03',
    title: 'Compare Evidence',
    subtitle: 'Contradiction detection',
    body: 'Cross-checks every claim against official documentation. Directly flags statutory conflicts (e.g., Electricity Act 15-day notice rules).',
    icon: Scale,
  },
  {
    step: '04',
    title: 'Multi-Factor Risk Scoring',
    subtitle: 'Transparent threat index',
    body: 'Calculates an objective 0-100 score analyzing urgency triggers, impersonation markers, payment pressure, and unverified links.',
    icon: Fingerprint,
  },
  {
    step: '05',
    title: 'Explain & Equip Human Decision',
    subtitle: 'Actionable verification checklist',
    body: 'Provides a concrete checklist of what to do next — not a blind yes/no from a conversational chatbot.',
    icon: CheckCircle2,
  },
]

const roadmapPhases = [
  {
    phase: 'Phase 1',
    status: 'Live MVP',
    title: 'Text & URL Deep Investigation',
    desc: 'Instant claim breakdown, web source retrieval, contradiction analysis, and risk scoring for messages and websites.',
    active: true,
  },
  {
    phase: 'Phase 2',
    status: 'In Progress',
    title: 'Screenshot & Notice OCR',
    desc: 'Visual document understanding for WhatsApp screenshot forward passes, fake FIR stamps, and utility bills.',
    active: false,
  },
  {
    phase: 'Phase 3',
    status: 'Planned',
    title: 'Browser Extension & Mobile Tap',
    desc: 'Real-time contextual safety shield embedded inside WhatsApp Web, Gmail, SMS inbox, and Chrome.',
    active: false,
  },
  {
    phase: 'Phase 4',
    status: 'Planned',
    title: 'Multilingual Indic Investigation',
    desc: 'Deep verification in Hindi, Bengali, Tamil, Telugu, Marathi, and regional fraud dialect nuances.',
    active: false,
  },
  {
    phase: 'Phase 5',
    status: 'Vision',
    title: 'Institutional Dashboards',
    desc: 'Enterprise threat intelligence feeds for banks, colleges, law enforcement, and telecom fraud centers.',
    active: false,
  },
]

export function LandingPage() {
  const navigate = useNavigate()
  const [activeStepTab, setActiveStepTab] = useState(0)

  function openPresetReport(scenario: ScenarioPreset) {
    navigate(`/report/${scenario.report.id}`)
  }

  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative border-b border-line/70 bg-gradient-to-b from-paper via-cream/40 to-paper py-16 lg:py-24">
        {/* Subtle decorative glow & cyber backdrop */}
        <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60" />
        <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-teal-bright/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-10 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-5">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              {/* Badge */}
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-teal uppercase">
                <Shield className="h-3.5 w-3.5 text-teal" />
                <span>Evidence-First AI Verification Agent</span>
              </div>

              {/* Title */}
              <h1 className="font-display text-4xl sm:text-6xl lg:text-[4rem] font-bold leading-[1.08] text-navy tracking-tight">
                Investigate before <br className="hidden sm:inline" />
                you <span className="text-teal underline decoration-teal/30 underline-offset-8">trust</span>.
              </h1>

              {/* Description */}
              <p className="mt-6 max-w-xl text-lg sm:text-xl leading-relaxed text-muted font-normal">
                An autonomous AI investigation agent that analyzes suspicious messages, notices,
                claims, and links — retrieves supporting evidence from trusted sources, identifies
                contradictions, and explains exactly what you should verify before taking action.
              </p>

              {/* CTA Row */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/investigate"
                  className="inline-flex items-center gap-2.5 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-cream shadow-lg shadow-navy/20 transition hover:bg-navy-soft hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Search className="h-4 w-4 text-teal-bright" />
                  <span>Investigate a Message or URL</span>
                  <ArrowRight className="h-4 w-4 text-white/70" />
                </Link>

                <button
                  type="button"
                  onClick={() => openPresetReport(PRESET_SCENARIOS[0])}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3.5 text-sm font-semibold text-navy shadow-xs transition hover:border-gold hover:bg-cream/40"
                >
                  <Eye className="h-4 w-4 text-gold" />
                  <span>View Sample Report</span>
                </button>
              </div>

              {/* Trust statement */}
              <div className="mt-8 flex items-center gap-3 text-xs text-muted border-t border-line/60 pt-4">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>
                  <strong>Not another AI chatbot.</strong> Every conclusion links to retrieved official evidence — then you decide.
                </span>
              </div>
            </div>

            {/* Hero Live Interactive Card Preview */}
            <div className="relative">
              <div className="rounded-[28px] border border-line/80 bg-white p-6 shadow-[0_20px_60px_-15px_rgba(11,31,58,0.18)]">
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-line">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-500" />
                    <span className="h-3 w-3 rounded-full bg-amber-500" />
                    <span className="h-3 w-3 rounded-full bg-emerald-500" />
                    <span className="text-xs font-semibold tracking-wider text-muted uppercase ml-2">
                      Live Agent Inspection
                    </span>
                  </div>
                  <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-[11px] font-bold text-red-700 uppercase">
                    Risk: 94 / 100
                  </span>
                </div>

                {/* Simulated Input */}
                <div className="mt-4 rounded-2xl bg-cream/70 border border-line/70 p-4">
                  <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-1">
                    Analyzed Input (Digital Arrest Scam)
                  </p>
                  <p className="text-sm font-medium text-navy leading-relaxed">
                    “This is Inspector Sharma from the Cyber Cell. Your Aadhaar is linked to a money-laundering case. Pay ₹48,000 immediately to avoid arrest. Do not tell anyone.”
                  </p>
                </div>

                {/* Evidence Decomposition */}
                <div className="mt-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-muted uppercase tracking-wider px-1">
                    <span>Atomic Claims Extracted</span>
                    <span>Evidence Verdict</span>
                  </div>

                  <div className="rounded-xl border border-line p-3 bg-paper hover:bg-cream/30 transition">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-medium text-navy">
                        <strong className="text-gold">Claim 1:</strong> Police inspector contacting via WhatsApp
                      </p>
                      <span className="shrink-0 rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-bold text-red-700">
                        Contradicts
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-muted">
                      Source: cybercrime.gov.in · Police do not conduct summons over messaging chats.
                    </p>
                  </div>

                  <div className="rounded-xl border border-line p-3 bg-paper hover:bg-cream/30 transition">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-medium text-navy">
                        <strong className="text-gold">Claim 2:</strong> Pay ₹48k to prevent immediate arrest
                      </p>
                      <span className="shrink-0 rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-bold text-red-700">
                        Contradicts
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-muted">
                      Source: mha.gov.in · No lawful fine or bail can be settled via private UPI.
                    </p>
                  </div>
                </div>

                {/* Action CTA */}
                <div className="mt-5 pt-3 border-t border-line flex items-center justify-between">
                  <span className="text-xs text-muted">Transparent agent audit trace ready</span>
                  <button
                    type="button"
                    onClick={() => openPresetReport(PRESET_SCENARIOS[0])}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal hover:text-teal-bright transition"
                  >
                    <span>Inspect Full Report</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Slide 2: The Internet Has a Trust Problem (Real Stats) */}
      <section className="border-b border-line bg-cream/50 py-16">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-teal uppercase">
              The Real Threat Landscape
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl text-navy font-bold">
              The Internet Has a Trust Problem.
            </h2>
            <p className="mt-3 text-base text-muted leading-relaxed">
              People receive messages that look completely legitimate: official government stamps,
              police impersonations, fake electric bills, and urgent false claims. The real gap:{' '}
              <strong className="text-navy">
                users cannot quickly determine what evidence supports a claim — or what to verify before acting.
              </strong>
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {stats.map((s) => {
              const IconComp = s.icon
              return (
                <div
                  key={s.label}
                  className="relative rounded-3xl border border-line bg-white p-7 shadow-xs hover:shadow-md transition group"
                >
                  <div className={`inline-flex rounded-2xl p-3 ${s.bg} ${s.color} mb-4`}>
                    <IconComp className="h-6 w-6" />
                  </div>
                  <p className="font-display text-4xl sm:text-5xl font-bold text-navy tracking-tight">
                    {s.value}
                  </p>
                  <p className="mt-2 text-base font-semibold text-teal">{s.label}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{s.subtext}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Slide 3: Meet TRUSTLENS - 5-Stage Agent Lifecycle */}
      <section className="py-20 border-b border-line bg-paper">
        <div className="mx-auto max-w-6xl px-5">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block rounded-full bg-teal-light px-3 py-1 text-xs font-semibold tracking-wider text-teal uppercase">
              Core Intelligence Architecture
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-navy">
              Meet TRUSTLENS
            </h2>
            <p className="mt-3 text-muted text-base">
              Submit a message, URL, or notice. TRUSTLENS investigates —{' '}
              <strong className="text-navy">claim by claim</strong> — and returns a structured evidence report.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-5">
            {agentLifecycle.map((item, idx) => {
              const Icon = item.icon
              const isSelected = activeStepTab === idx
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStepTab(idx)}
                  className={`text-left rounded-3xl p-5 border transition-all ${
                    isSelected
                      ? 'border-teal bg-white shadow-md ring-2 ring-teal/20 -translate-y-1'
                      : 'border-line bg-white/70 hover:bg-white hover:border-gold'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl font-bold text-gold">{item.step}</span>
                    <Icon className={`h-5 w-5 ${isSelected ? 'text-teal' : 'text-muted'}`} />
                  </div>
                  <h3 className="mt-3 font-semibold text-navy text-sm">{item.title}</h3>
                  <p className="text-[11px] font-medium text-teal mt-0.5">{item.subtitle}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{item.body}</p>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Slide 4: From Suspicious Message -> Evidence-Based Decision (Chevron Pipeline) */}
      <section id="pipeline" className="py-20 border-b border-line bg-cream/40">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-teal uppercase">
              Full Transparent Pipeline
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-navy">
              From Suspicious Message → Evidence-Based Decision
            </h2>
            <p className="mt-3 text-sm text-muted">
              Every step is completely transparent. Users see exactly what was investigated, which sources were consulted, and how conclusions were reached.
            </p>
          </div>

          {/* Chevrons Flow */}
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
            {pipelineSteps.map((step) => {
              const StepIcon = step.icon
              return (
                <div
                  key={step.number}
                  className="relative rounded-2xl border border-line bg-white p-4 shadow-xs hover:border-teal transition group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-navy text-[11px] font-bold text-cream">
                      {step.number}
                    </span>
                    <StepIcon className="h-4 w-4 text-teal group-hover:scale-110 transition" />
                  </div>
                  <h4 className="font-semibold text-navy text-xs leading-snug">{step.name}</h4>
                  <p className="mt-1 text-[11px] text-muted leading-relaxed">{step.desc}</p>
                </div>
              )
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-teal/20 bg-teal/5 p-4 text-center text-xs text-navy font-medium">
            <span className="font-bold text-teal">Guaranteed Human-In-The-Loop:</span> TRUSTLENS never executes actions, blocks accounts, or makes decisions for you. It prepares the facts, spots the lies, and empowers you to make safe decisions.
          </div>
        </div>
      </section>

      {/* Slide 5: Not Another AI Chatbot (Comparison Matrix) */}
      <section id="comparison" className="bg-navy py-20 text-cream relative">
        <div className="pointer-events-none absolute inset-0 bg-grid-pattern-dark opacity-30" />
        <div className="relative mx-auto max-w-6xl px-5">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-block rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold tracking-wider text-gold uppercase">
                Slide 5 · Foundational Difference
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold leading-tight">
                Not Another <br className="hidden sm:inline" />
                AI Chatbot
              </h2>
              <p className="mt-4 text-cream/70 text-base leading-relaxed">
                Conventional conversational bots give monolithic answers based on trained probability. When dealing with extortion or phishing, a hallucinated answer is dangerous. TRUSTLENS is engineered as an empirical investigative pipeline.
              </p>

              <div className="mt-8 rounded-2xl border border-white/10 bg-navy-soft/70 p-5">
                <div className="flex items-center gap-2 text-xs font-bold text-red-400 uppercase tracking-wider mb-2">
                  <Bot className="h-4 w-4" /> Traditional AI
                </div>
                <p className="text-sm text-cream/80 font-mono">
                  User asks → AI answers. <br />
                  The user still has to decide: <em className="text-gold">“Why should I trust this?”</em>
                </p>
              </div>

              <div className="mt-4 rounded-2xl border border-teal-bright/40 bg-teal/20 p-5">
                <div className="flex items-center gap-2 text-xs font-bold text-teal-bright uppercase tracking-wider mb-2">
                  <ShieldCheck className="h-4 w-4" /> TRUSTLENS Pipeline
                </div>
                <p className="text-sm text-cream font-mono">
                  User submits claim → Investigation → Evidence Retrieval → Contradiction Check → Explanation → <strong className="text-teal-bright">Human Decision</strong>
                </p>
              </div>
            </div>

            {/* Matrix comparison points */}
            <div className="grid gap-4">
              {[
                {
                  title: 'Evidence-First Reasoning',
                  detail: 'Every conclusion links to retrieved evidence snippets and verifiable source URLs. No unsubstantiated opinions.',
                  badge: 'Source Verification',
                },
                {
                  title: 'Claim-Level Analysis',
                  detail: 'Each claim inside a message is isolated and evaluated on its own merits, rather than lumping the message into a vague yes/no.',
                  badge: 'Atomic Granularity',
                },
                {
                  title: 'Contradiction Detection',
                  detail: 'Actively searches for counter-evidence that contradicts statutory laws, bank notices, or police protocols.',
                  badge: 'Adversarial Checks',
                },
                {
                  title: 'Transparent Investigation Trace',
                  detail: 'Users see what was investigated, which queries were issued, which sources responded, and how conclusions formed.',
                  badge: 'Complete Audit Log',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-navy-soft/60 p-5 hover:border-teal-bright/60 transition"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-teal-bright text-base">{item.title}</h3>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-gold bg-gold/10 px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-cream/80 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Slide 7: One Agent. Many Trust Problems (Interactive Scam Presets) */}
      <section id="presets" className="py-20 border-b border-line bg-paper">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-widest text-teal uppercase">
                Slide 7 · Multi-Domain Coverage
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-navy">
                One Agent. Many Trust Problems.
              </h2>
              <p className="mt-2 text-sm text-muted max-w-xl">
                Explore real scam patterns currently threatening citizens. Click any preset to test the agent immediately.
              </p>
            </div>

            <Link
              to="/investigate"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-xs font-semibold text-navy hover:border-gold transition shadow-xs"
            >
              <span>Test custom message</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PRESET_SCENARIOS.map((scenario) => {
              const isHigh = scenario.report.riskLevel === 'high'
              return (
                <div
                  key={scenario.id}
                  className="flex flex-col justify-between rounded-3xl border border-line bg-white p-6 shadow-xs hover:shadow-md hover:border-gold transition group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="rounded-full bg-cream px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-navy uppercase">
                        {scenario.tag}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                          isHigh ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        Risk {scenario.report.riskScore}/100
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-navy group-hover:text-teal transition">
                      {scenario.title}
                    </h3>

                    <p className="mt-3 text-xs text-muted line-clamp-3 italic bg-paper p-3 rounded-xl border border-line/50">
                      &quot;{scenario.previewText}&quot;
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {scenario.report.riskFlags.slice(0, 2).map((flag) => (
                        <span key={flag} className="text-[10px] text-muted bg-cream px-2 py-0.5 rounded-md">
                          {flag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-line flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => openPresetReport(scenario)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-teal transition"
                    >
                      <span>Review Evidence</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        navigate(`/investigate?preset=${scenario.id}`)
                      }}
                      className="text-[11px] text-teal font-medium hover:underline"
                    >
                      Run Again
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Slide 6: Built as a Real Agentic System (Tech Stack & Architecture) */}
      <section id="techstack" className="py-20 border-b border-line bg-cream/40">
        <div className="mx-auto max-w-6xl px-5">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block rounded-full bg-navy text-cream px-3 py-1 text-xs font-semibold tracking-wider uppercase">
              Slide 6 · Architecture & Engineering
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-navy">
              Built as a Real Agentic System
            </h2>
            <p className="mt-2 text-sm text-muted">
              Designed from first principles as an autonomous multi-stage investigation agent.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-3xl border border-line bg-white p-6 shadow-xs">
              <span className="text-[11px] font-bold text-teal tracking-wider uppercase block mb-1">
                Frontend
              </span>
              <h3 className="font-display text-xl font-bold text-navy">React + Tailwind</h3>
              <p className="mt-2 text-xs text-muted leading-relaxed">
                Evidence dashboard, dynamic claim cards, contradiction callouts, and real-time risk gauges.
              </p>
            </div>

            <div className="rounded-3xl border border-line bg-white p-6 shadow-xs">
              <span className="text-[11px] font-bold text-gold tracking-wider uppercase block mb-1">
                Backend
              </span>
              <h3 className="font-display text-xl font-bold text-navy">Node.js + Express</h3>
              <p className="mt-2 text-xs text-muted leading-relaxed">
                Agent orchestration, web retrieval pipeline, session management, and investigation storage.
              </p>
            </div>

            <div className="rounded-3xl border border-line bg-white p-6 shadow-xs">
              <span className="text-[11px] font-bold text-teal tracking-wider uppercase block mb-1">
                AI Layer
              </span>
              <h3 className="font-display text-xl font-bold text-navy">Gemini API</h3>
              <p className="mt-2 text-xs text-muted leading-relaxed">
                Atomic claim extraction, query generation, contradiction analysis, and risk scoring.
              </p>
            </div>

            <div className="rounded-3xl border border-line bg-white p-6 shadow-xs">
              <span className="text-[11px] font-bold text-navy-soft tracking-wider uppercase block mb-1">
                Infrastructure
              </span>
              <h3 className="font-display text-xl font-bold text-navy">PostgreSQL + Cloud Run</h3>
              <p className="mt-2 text-xs text-muted leading-relaxed">
                Scalable, persistent investigation storage with instant cold starts and high concurrency.
              </p>
            </div>
          </div>

          {/* Hackathon Callout */}
          <div className="mt-8 rounded-2xl border border-gold/40 bg-white p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold">
                <Zap className="h-5 w-5" />
              </div>
              <div>
                <p className="font-bold text-navy text-sm">
                  10-Hour MVP Sprint: UI → Claim Extraction → Retrieval → Risk Dashboard → Deployment
                </p>
                <p className="text-xs text-muted">
                  Built end-to-end for KILN &apos;26 Autonomous AI Agents Hackathon.
                </p>
              </div>
            </div>
            <Link
              to="/investigate"
              className="shrink-0 rounded-full bg-navy px-5 py-2.5 text-xs font-semibold text-cream hover:bg-navy-soft transition"
            >
              Try the MVP Now
            </Link>
          </div>
        </div>
      </section>

      {/* Slide 7 Part 2: Product Roadmap (Phases 1-5) */}
      <section className="py-20 border-b border-line bg-paper">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold tracking-widest text-teal uppercase">
              Evolutionary Vision
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-navy">
              Product Roadmap
            </h2>
            <p className="mt-2 text-sm text-muted">
              From our hackathon MVP to cross-platform autonomous protection.
            </p>
          </div>

          <div className="space-y-4">
            {roadmapPhases.map((phase, idx) => (
              <div
                key={phase.phase}
                className={`flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border p-5 transition ${
                  phase.active
                    ? 'border-teal bg-white shadow-sm ring-1 ring-teal/20'
                    : 'border-line bg-white/60'
                }`}
              >
                <div className="flex items-start md:items-center gap-4">
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold ${
                      phase.active ? 'bg-teal text-white' : 'bg-cream text-muted'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-navy text-sm">{phase.title}</h3>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          phase.active ? 'bg-emerald-100 text-emerald-800' : 'bg-cream text-muted'
                        }`}
                      >
                        {phase.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted max-w-2xl">{phase.desc}</p>
                  </div>
                </div>

                {phase.active ? (
                  <Link
                    to="/investigate"
                    className="shrink-0 self-start md:self-center inline-flex items-center gap-1.5 text-xs font-semibold text-teal hover:underline"
                  >
                    <span>Use Phase 1 Now</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                ) : (
                  <span className="text-[11px] text-muted self-start md:self-center">Future Sprint</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action Banner */}
      <section className="bg-gradient-to-r from-navy via-navy-soft to-navy py-16 text-cream">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <div className="inline-flex rounded-full bg-teal/20 px-3 py-1 text-xs font-semibold tracking-wider text-teal-bright uppercase mb-3">
            TRUSTLENS AI
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold">
            Investigate. Verify. Decide.
          </h2>
          <p className="mt-4 text-cream/75 text-base max-w-xl mx-auto">
            Stop guessing whether that urgent WhatsApp notice, bank message, or link is genuine. Let TRUSTLENS gather the evidence first.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/investigate"
              className="rounded-full bg-teal px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal/30 hover:bg-teal-bright transition hover:scale-105"
            >
              Start an Investigation Now
            </Link>
            <button
              type="button"
              onClick={() => openPresetReport(PRESET_SCENARIOS[0])}
              className="rounded-full border border-white/20 bg-white/10 px-7 py-3.5 text-sm font-semibold text-cream hover:bg-white/20 transition"
            >
              Review Sample Evidence Report
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}
