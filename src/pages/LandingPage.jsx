import { useNavigate } from 'react-router-dom'
import { ArrowRight, Shield, TrendingDown, BookOpen, CheckCircle2, Lock } from 'lucide-react'

// ─── Data ────────────────────────────────────────────────────────────────────

const DIFFERENTIATORS = [
  {
    icon: '🏦',
    title: 'Starts from your take-home',
    body: 'Tell us what lands in your bank. We handle the rest. No CTC or gross salary needed.',
  },
  {
    icon: '💬',
    title: 'Plain language, no jargon',
    body: "We ask 'How much rent do you pay?' not 'Enter Section 10(13A) exemption.'",
  },
  {
    icon: '📖',
    title: 'Explains your result',
    body: "We don't just give you a number. We show you exactly why one regime is better for your situation.",
  },
]

const COVERAGE_TAGS = [
  'HRA', 'Provident Fund', '80C Investments', 'Health Insurance',
  'Home Loan Interest', 'NPS', 'Professional Tax', 'Savings Interest',
  'FD Interest', 'Standard Deduction', 'Section 87A Rebate', '80GG',
]

const HOW_IT_WORKS = [
  {
    step: '01',
    icon: '📝',
    title: 'Answer 7 short questions',
    body: 'In plain English, one at a time. No tax jargon, no CA required.',
  },
  {
    step: '02',
    icon: '⚡',
    title: 'Watch your tax update live',
    body: 'See both regimes update in real time as you answer each question.',
  },
  {
    step: '03',
    icon: '🎯',
    title: 'Get your verdict',
    body: 'Clear recommendation with slab-by-slab breakdown and personalized tips.',
  },
]

// ─── Sub-components ──────────────────────────────────────────────────────────

function ExampleResultCard({ blurred = false }) {
  return (
    <div className={`bg-white rounded-xl shadow-lg border border-border overflow-hidden ${blurred ? 'opacity-90' : ''}`}>
      {/* Header */}
      <div className="bg-success px-5 py-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-white text-lg">🎉</span>
          <span className="text-white font-bold text-sm uppercase tracking-wide">Go with New Tax Regime</span>
        </div>
        <p className="text-white/90 text-xs">You save ₹24,500 in tax this year · That's ₹2,041/month</p>
      </div>

      {/* Comparison */}
      <div className="p-4">
        <div className="grid grid-cols-2 gap-3">
          {/* Old */}
          <div className="bg-slate-50 rounded-lg p-3 border border-slate-200">
            <p className="text-xs text-text-muted font-medium uppercase tracking-wide mb-1">Old Regime</p>
            <p className="text-xl font-bold text-text-primary">₹83,200</p>
            <p className="text-xs text-text-muted mt-1">tax payable</p>
          </div>
          {/* New */}
          <div className="bg-winner-bg rounded-lg p-3 border-2 border-success">
            <div className="flex items-center justify-between mb-1">
              <p className="text-xs text-success font-bold uppercase tracking-wide">New Regime</p>
              <span className="text-xs bg-success text-white px-1.5 py-0.5 rounded-full font-bold">✓ BETTER</span>
            </div>
            <p className="text-xl font-bold text-success">₹58,700</p>
            <p className="text-xs text-success/80 mt-1">saves ₹24,500</p>
          </div>
        </div>

        {/* Mini breakdown */}
        <div className="mt-3 space-y-1">
          {[
            ['Standard Deduction', '₹50,000', '₹75,000'],
            ['HRA Exemption', '₹96,000', '—'],
            ['80C Deductions', '₹1,50,000', '—'],
          ].map(([label, old, nw]) => (
            <div key={label} className="flex items-center text-xs text-text-muted">
              <span className="flex-1">{label}</span>
              <span className="w-20 text-right text-slate-500">{old}</span>
              <span className="w-20 text-right text-success font-medium">{nw}</span>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-text-muted mt-3 italic">
          ✦ This is what your results will look like
        </p>
      </div>
    </div>
  )
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-bg-dark text-white">

      {/* ── SECTION A — HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        {/* Background glow blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand/20 rounded-full blur-3xl" />
          <div className="absolute top-20 right-0 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left — Copy */}
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-brand/10 border border-brand/20 text-brand text-sm font-medium px-4 py-1.5 rounded-full mb-6">
                <span className="w-2 h-2 rounded-full bg-brand animate-pulse-slow" />
                FY 2025-26 (AY 2026-27) · Finance Act 2025
              </div>

              <h1 className="text-4xl sm:text-5xl font-black leading-tight mb-6">
                Find out which tax regime{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-purple-400">
                  saves you more money
                </span>
              </h1>

              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                A 3-minute calculator built for salaried Indians.{' '}
                <span className="text-white font-medium">No CA needed.</span>{' '}
                Starts from what lands in your bank account.
              </p>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <button
                  id="hero-cta-btn"
                  onClick={() => navigate('/calculator')}
                  className="group flex items-center gap-3 bg-brand hover:bg-brand-hover text-white font-bold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-brand transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
                >
                  Calculate My Tax
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Trust badge */}
              <div className="flex items-center gap-2 mt-5 text-slate-400 text-sm">
                <Lock className="w-4 h-4 text-slate-500" />
                <span>Your data never leaves your browser. Nothing is stored or shared.</span>
              </div>
            </div>

            {/* Right — Example Result Card */}
            <div className="hidden lg:block">
              <div className="relative">
                {/* Decorative ring */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand/30 to-purple-500/30 blur-xl -z-10 scale-110" />
                <ExampleResultCard />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION B — WHY THIS IS DIFFERENT ───────────────────────────── */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-3">Why this is different</h2>
            <p className="text-slate-400">Most tax calculators overwhelm you. This one teaches you.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {DIFFERENTIATORS.map((d, i) => (
              <div
                key={d.title}
                className={`glass-card rounded-xl p-6 hover:bg-white/10 transition-colors duration-200 fade-in-up fade-in-up-delay-${i + 1}`}
              >
                <div className="text-4xl mb-4">{d.icon}</div>
                <h3 className="text-white font-bold text-lg mb-2">{d.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{d.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION C — WHAT WE COVER ────────────────────────────────────── */}
      <section className="py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-white mb-2">What we cover</h2>
            <p className="text-slate-400 text-sm">Every major deduction and income element, handled automatically.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {COVERAGE_TAGS.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1.5 bg-white/5 border border-white/10 text-slate-300 text-sm font-medium px-4 py-2 rounded-full hover:bg-white/10 hover:border-brand/40 hover:text-white transition-all duration-150"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-success flex-shrink-0" />
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION D — HOW IT WORKS ─────────────────────────────────────── */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-3">How it works</h2>
            <p className="text-slate-400">Three steps. Three minutes. Done.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connector line on desktop */}
            <div className="hidden md:block absolute top-8 left-1/4 right-1/4 h-px bg-gradient-to-r from-brand/40 via-purple-500/40 to-brand/40" />

            {HOW_IT_WORKS.map((step, i) => (
              <div key={step.step} className="text-center relative">
                {/* Step number */}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl gradient-brand mb-4 shadow-lg shadow-brand/30">
                  <span className="text-2xl">{step.icon}</span>
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-bg-dark border border-brand/40 rounded-full flex items-center justify-center">
                  <span className="text-brand text-xs font-bold">{i + 1}</span>
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>

          {/* CTA repeat */}
          <div className="text-center mt-12">
            <button
              id="how-it-works-cta-btn"
              onClick={() => navigate('/calculator')}
              className="group inline-flex items-center gap-2 bg-brand hover:bg-brand-hover text-white font-bold px-8 py-3.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
            >
              Start my calculation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* ── SECTION E — EXAMPLE RESULT (Mobile) ─────────────────────────── */}
      <section className="py-16 border-t border-white/5 lg:hidden">
        <div className="max-w-md mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">This is what you'll get</h2>
            <p className="text-slate-400 text-sm">A clear verdict with numbers that make sense.</p>
          </div>
          <ExampleResultCard />
        </div>
      </section>

      {/* ── SECTION F — FOOTER ───────────────────────────────────────────── */}
      <footer className="border-t border-white/10 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Logo row */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg gradient-brand flex items-center justify-center">
                <span className="text-white font-black text-sm">₹</span>
              </div>
              <span className="text-white font-bold text-lg">FocusTax</span>
            </div>
            <p className="text-slate-500 text-sm text-center md:text-right">
              FY 2025-26 (AY 2026-27) · All calculations based on Finance Act 2025 · Built for salaried individuals
            </p>
          </div>

          {/* Divider */}
          <div className="border-t border-white/5 pt-6 space-y-2">
            <div className="flex items-center justify-center gap-2 text-slate-500 text-xs">
              <Shield className="w-3.5 h-3.5" />
              <span>No data is stored. This tool runs entirely in your browser.</span>
            </div>
            <p className="text-center text-slate-600 text-xs">
              This tool is for educational purposes only. For personalized tax advice, consult a Chartered Accountant.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
