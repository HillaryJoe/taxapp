import React, { useMemo, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { calculateOldRegime, calculateNewRegime } from '../engine/taxEngine'
import { fmt } from '../engine/insightsEngine'

export default function TaxPreviewPanel({ state }) {
  const calculations = useMemo(() => {
    const oldRes = calculateOldRegime(state)
    const newRes = calculateNewRegime(state)
    const diff = Math.abs(oldRes.totalTax - newRes.totalTax)
    const winner = oldRes.totalTax === newRes.totalTax
      ? 'both'
      : oldRes.totalTax < newRes.totalTax
        ? 'old'
        : 'new'
    
    return { oldRes, newRes, diff, winner }
  }, [state])

  const { oldRes, newRes, diff, winner } = calculations
  const [prevWinner, setPrevWinner] = useState(winner)
  const [flash, setFlash] = useState(false)

  // Trigger a subtle green flash animation when the winner switches or tax gap widens
  useEffect(() => {
    if (winner !== prevWinner && winner !== 'both') {
      setFlash(true)
      const t = setTimeout(() => setFlash(false), 600)
      setPrevWinner(winner)
      return () => clearTimeout(t)
    }
  }, [winner, diff, prevWinner])

  const isComplete = state.currentStep === 7

  return (
    <div className={`bg-text-primary text-white p-6 rounded-3xl shadow-lg border h-full flex flex-col justify-between transition-all duration-500 ${
      flash ? 'border-success bg-success/10 shadow-lg shadow-success/15' : 'border-white/10'
    }`}>
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-base font-bold uppercase tracking-wider text-text-muted">Live Tax Summary</h2>
          {!isComplete && (
            <span className="text-[10px] bg-white/10 text-white/80 font-bold px-2 py-0.5 rounded">
              Draft Estimate
            </span>
          )}
        </div>

        {/* Big Old vs New regime display */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* Old Regime Card */}
          <motion.div
            layout
            className={`p-4 rounded-2xl border transition-all ${
              winner === 'old'
                ? 'border-success bg-success/10 shadow-sm shadow-success/5'
                : winner === 'both'
                  ? 'border-white/20 bg-white/5'
                  : 'border-white/5 bg-white/0 opacity-70'
            }`}
          >
            <div className="text-[10px] uppercase font-bold text-text-muted">Old Regime Tax</div>
            <motion.div
              key={oldRes.totalTax}
              initial={{ scale: 0.95, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              className="text-xl font-extrabold mt-1"
            >
              ₹{fmt(oldRes.totalTax)}
            </motion.div>
            {winner === 'old' && (
              <span className="inline-block mt-2 text-[9px] bg-success text-text-primary font-extrabold px-1.5 py-0.5 rounded uppercase">
                Better by ₹{fmt(diff)}
              </span>
            )}
          </motion.div>

          {/* New Regime Card */}
          <motion.div
            layout
            className={`p-4 rounded-2xl border transition-all ${
              winner === 'new'
                ? 'border-success bg-success/10 shadow-sm shadow-success/5'
                : winner === 'both'
                  ? 'border-white/20 bg-white/5'
                  : 'border-white/5 bg-white/0 opacity-70'
            }`}
          >
            <div className="text-[10px] uppercase font-bold text-text-muted">New Regime Tax</div>
            <motion.div
              key={newRes.totalTax}
              initial={{ scale: 0.95, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              className="text-xl font-extrabold mt-1"
            >
              ₹{fmt(newRes.totalTax)}
            </motion.div>
            {winner === 'new' && (
              <span className="inline-block mt-2 text-[9px] bg-success text-text-primary font-extrabold px-1.5 py-0.5 rounded uppercase">
                Better by ₹{fmt(diff)}
              </span>
            )}
            {winner === 'both' && (
              <span className="inline-block mt-2 text-[9px] bg-white/30 text-white font-semibold px-1.5 py-0.5 rounded uppercase">
                Both are equal
              </span>
            )}
          </motion.div>
        </div>

        {/* Verdict Box */}
        <AnimatePresence mode="wait">
          <motion.div
            key={winner + diff}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            className="bg-white/5 rounded-2xl p-4 mb-6 space-y-1"
          >
            {winner === 'both' ? (
              <p className="text-xs text-white/90">
                🎉 <strong>Both regimes give the same tax!</strong> You can choose the New Regime for simplicity.
              </p>
            ) : (
              <p className="text-xs text-white/90">
                💡 <strong>Go with the {winner === 'old' ? 'Old' : 'New'} Regime</strong> to save{' '}
                <strong className="text-success text-sm font-extrabold">₹{fmt(diff)}</strong> this year!
              </p>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Core items comparison */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted">Taxable Income Math</h3>
          
          <div className="flex justify-between items-center text-xs py-1 border-b border-white/5">
            <span className="text-white/60">Taxable Income (Old):</span>
            <span className="font-semibold text-white/90">₹{fmt(oldRes.taxableIncome)}</span>
          </div>

          <div className="flex justify-between items-center text-xs py-1 border-b border-white/5">
            <span className="text-white/60">Taxable Income (New):</span>
            <span className="font-semibold text-white/90">₹{fmt(newRes.taxableIncome)}</span>
          </div>

          <div className="flex justify-between items-center text-xs py-1 border-b border-white/5">
            <span className="text-white/60">Deductions Applied (Old):</span>
            <span className="font-semibold text-success">
              -₹{fmt(Object.values(oldRes.deductions).reduce((s, c) => s + c, 0))}
            </span>
          </div>

          <div className="flex justify-between items-center text-xs py-1">
            <span className="text-white/60">Deductions Applied (New):</span>
            <span className="font-semibold text-success">
              -₹{fmt(newRes.standardDeduction + newRes.deduction80CCD2)}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-4 border-t border-white/5 text-[10px] text-text-muted flex items-center space-x-2 leading-relaxed">
        <span>📊</span>
        <span>
          {isComplete
            ? 'Estimate fully calculated using standard rules.'
            : 'Estimate updates as you answer. Based on answers so far.'}
        </span>
      </div>
    </div>
  )
}
