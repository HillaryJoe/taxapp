import React, { useState } from 'react'
import { fmt } from '../engine/insightsEngine'

export default function ResultVerdict({ winner, diff, oldTax, newTax, onRecalculate }) {
  const [copied, setCopied] = useState(false)

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const monthlySavings = Math.round(diff / 12)

  const isBothEqual = winner === 'both'

  return (
    <div className={`p-6 sm:p-8 rounded-3xl text-white shadow-xl ${
      isBothEqual
        ? 'bg-gradient-to-br from-text-primary to-slate-700'
        : 'bg-gradient-to-br from-success to-emerald-600'
    }`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎉</span>
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-wide">
              {isBothEqual 
                ? 'Both Regimes are Equal' 
                : winner === 'old' 
                  ? 'Go with the Old Tax Regime' 
                  : 'Go with the New Tax Regime'}
            </h2>
          </div>
          
          {isBothEqual ? (
            <p className="text-sm text-white/90">
              Both regimes result in the exact same tax of <strong>₹{fmt(oldTax)}</strong>. We recommend the <strong>New Regime</strong> as it is simpler and requires no investments declaration.
            </p>
          ) : (
            <p className="text-sm text-white/90">
              You will save <strong className="text-yellow-300 text-lg font-extrabold">₹{fmt(diff)}</strong> in tax this year by choosing the {winner === 'old' ? 'Old' : 'New'} Regime. That is roughly <strong className="text-yellow-300">₹{fmt(monthlySavings)}/month</strong> back in your pockets!
            </p>
          )}

          <div className="flex flex-wrap gap-4 pt-2 text-xs text-white/70">
            <div>
              Old Regime Tax: <strong className="text-white font-semibold">₹{fmt(oldTax)}</strong>
            </div>
            <div className="hidden sm:block">|</div>
            <div>
              New Regime Tax: <strong className="text-white font-semibold">₹{fmt(newTax)}</strong>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
          <button
            type="button"
            onClick={onRecalculate}
            className="px-5 py-3 rounded-xl bg-white text-text-primary hover:bg-bg-subtle font-bold text-sm shadow transition-all hover:-translate-y-0.5 active:translate-y-0"
          >
            🔄 Recalculate
          </button>
          
          <button
            type="button"
            onClick={handleShare}
            className="px-5 py-3 rounded-xl bg-black/20 hover:bg-black/35 text-white font-bold text-sm border border-white/20 transition-all hover:-translate-y-0.5 active:translate-y-0 relative"
          >
            {copied ? '✅ Link Copied!' : '🔗 Share Result'}
          </button>
        </div>
      </div>
    </div>
  )
}
