import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { checkBackendHealth } from '../lib/api'
import { Logo } from './Logo'
import { PhoneCall, ShieldCheck, Sparkles } from 'lucide-react'

export function Layout() {
  const [backendStatus, setBackendStatus] = useState<{ ok: boolean; gemini: boolean } | null>(null)
  const location = useLocation()

  useEffect(() => {
    checkBackendHealth()
      .then(setBackendStatus)
      .catch(() => setBackendStatus({ ok: false, gemini: false }))
  }, [location.pathname])

  return (
    <div className="min-h-svh flex flex-col bg-paper text-ink font-sans selection:bg-teal-light selection:text-teal">
      {/* Top Banner: Hackathon & Scam Emergency Line */}
      <div className="border-b border-line bg-navy text-cream text-xs py-1.5 px-4">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal/30 px-2 py-0.5 text-[11px] font-medium text-teal-bright">
              <Sparkles className="h-3 w-3" />
              KILN &apos;26 · COHERELIVE
            </span>
            <span className="text-white/60 hidden sm:inline">Autonomous AI Agents Track</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="tel:1930"
              className="inline-flex items-center gap-1.5 text-cream/90 hover:text-white transition font-medium"
              title="National Cyber Crime Helpline"
            >
              <PhoneCall className="h-3 w-3 text-gold" />
              <span>Cybercrime Helpline: <strong className="text-gold">1930</strong> (India)</span>
            </a>
            <div className="hidden md:flex items-center gap-1 text-[11px] text-white/50">
              <span className={`inline-block h-2 w-2 rounded-full ${backendStatus?.gemini ? 'bg-emerald-400' : 'bg-amber-400'}`} />
              <span>{backendStatus?.gemini ? 'Live Gemini Active' : 'Demo Mode Active'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-30 border-b border-line/80 bg-paper/95 backdrop-blur-md shadow-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
          <Link to="/" aria-label="TRUSTLENS home" className="hover:opacity-95 transition">
            <Logo withBadge={true} />
          </Link>

          <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `rounded-full px-3.5 py-1.5 transition ${
                  isActive ? 'bg-navy text-cream font-semibold' : 'text-navy-soft hover:bg-cream'
                }`
              }
            >
              Overview
            </NavLink>
            <a
              href="/#pipeline"
              className="rounded-full px-3.5 py-1.5 text-navy-soft hover:bg-cream transition"
            >
              Agent Pipeline
            </a>
            <a
              href="/#comparison"
              className="rounded-full px-3.5 py-1.5 text-navy-soft hover:bg-cream transition"
            >
              vs Traditional AI
            </a>
            <a
              href="/#presets"
              className="rounded-full px-3.5 py-1.5 text-navy-soft hover:bg-cream transition"
            >
              Scam Library
            </a>
            <a
              href="/#techstack"
              className="rounded-full px-3.5 py-1.5 text-navy-soft hover:bg-cream transition"
            >
              Architecture
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/investigate"
              className="inline-flex items-center gap-2 rounded-full bg-navy hover:bg-navy-soft text-cream px-5 py-2.5 text-sm font-semibold shadow-sm transition hover:shadow-md transform active:scale-95"
            >
              <ShieldCheck className="h-4 w-4 text-teal-bright" />
              <span>Investigate Now</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content View */}
      <div className="flex-1">
        <Outlet />
      </div>

      {/* Footer */}
      <footer className="border-t border-line bg-cream/80 text-muted text-sm mt-auto">
        <div className="mx-auto max-w-6xl px-5 py-12">
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4 pb-8 border-b border-line">
            <div>
              <Logo />
              <p className="mt-3 text-xs leading-relaxed text-muted">
                An evidence-first investigation agent that analyzes suspicious messages, notices,
                claims, and links before you take action.
              </p>
              <p className="mt-2 text-xs font-semibold text-navy">
                Investigate. Verify. Decide.
              </p>
            </div>

            <div>
              <p className="font-semibold text-navy text-xs tracking-wider uppercase mb-3">Investigation Types</p>
              <ul className="space-y-2 text-xs">
                <li><Link to="/investigate" className="hover:text-navy transition">Digital Arrest Extortion</Link></li>
                <li><Link to="/investigate" className="hover:text-navy transition">Electricity Bill Notice</Link></li>
                <li><Link to="/investigate" className="hover:text-navy transition">Job & Task Investment Scams</Link></li>
                <li><Link to="/investigate" className="hover:text-navy transition">Public Circulars & Advisories</Link></li>
              </ul>
            </div>

            <div>
              <p className="font-semibold text-navy text-xs tracking-wider uppercase mb-3">Official Helplines</p>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="https://cybercrime.gov.in" target="_blank" rel="noreferrer" className="text-teal hover:underline font-medium">
                    National Cyber Crime Portal (cybercrime.gov.in)
                  </a>
                </li>
                <li>
                  <a href="tel:1930" className="text-navy font-semibold hover:text-teal transition">
                    Toll-Free Helpline: 1930
                  </a>
                </li>
                <li>
                  <a href="https://www.cert-in.org.in" target="_blank" rel="noreferrer" className="hover:text-navy transition">
                    CERT-In Security Advisories
                  </a>
                </li>
                <li>
                  <a href="https://sancharsaathi.gov.in" target="_blank" rel="noreferrer" className="hover:text-navy transition">
                    Chakshu / Sanchar Saathi Reporting
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-semibold text-navy text-xs tracking-wider uppercase mb-3">Project Details</p>
              <p className="text-xs text-muted leading-relaxed">
                Built for <strong className="text-navy">KILN &apos;26 · Coherelive Autonomous AI Agents</strong>.
              </p>
              <div className="mt-3 rounded-xl border border-line bg-white p-3 text-xs">
                <span className="font-semibold text-teal block">10-Hour Hackathon MVP</span>
                <span className="text-[11px] text-muted">React + Tailwind · Node.js · Gemini API · Google Cloud Run</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p>© 2026 TRUSTLENS. Designed as an evidence-first investigation assistant. Not legal advice.</p>
            <p className="text-muted">Always verify through official government or banking channels before acting.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
