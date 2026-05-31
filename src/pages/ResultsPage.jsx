import React, { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCalculator } from '../context/CalculatorContext'
import { calculateOldRegime, calculateNewRegime, generateInsights, generateSuggestions } from '../engine'
import { ResultVerdict, SlabTable, SlabBarChart, InsightCard, SuggestionCard } from '../components'
import { fmt } from '../engine/insightsEngine'

export default function ResultsPage() {
  const navigate = useNavigate()
  const { state, dispatch } = useCalculator()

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

  const insights = useMemo(() => generateInsights(state, oldRes, newRes), [state, oldRes, newRes])
  const suggestions = useMemo(() => generateSuggestions(state, oldRes, newRes), [state, oldRes, newRes])

  const handleRecalculate = () => {
    dispatch({ type: 'RESET' })
    navigate('/calculator')
  }

  const oldDeductionsSum = Object.values(oldRes.deductions).reduce((s, c) => s + c, 0)
  const newDeductionsSum = newRes.standardDeduction + newRes.deduction80CCD2

  return (
    <div className="min-h-screen bg-bg-subtle py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
        {/* Section A: Verdict Hero */}
        <ResultVerdict
          winner={winner}
          diff={diff}
          oldTax={oldRes.totalTax}
          newTax={newRes.totalTax}
          onRecalculate={handleRecalculate}
        />

        {/* Section B: Side-by-Side Comparison Card */}
        <div className="bg-white border border-border rounded-3xl shadow-sm overflow-hidden p-6 sm:p-8 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider">Side-by-Side Comparison</h3>
            <p className="text-xs text-text-secondary">A detailed breakdown comparing how each regime treats deductions.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-border bg-bg-subtle/50 font-bold text-text-primary">
                  <th className="px-4 py-3">Salary & Deduction Breakdown</th>
                  <th className="px-4 py-3 text-right">Old Regime</th>
                  <th className="px-4 py-3 text-right">New Regime</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50 text-text-secondary">
                <tr>
                  <td className="px-4 py-3 font-semibold text-text-primary">Annual Gross Salary</td>
                  <td className="px-4 py-3 text-right font-mono text-text-primary">
                    ₹{fmt(oldRes.gti + oldDeductionsSum - (state.savingsInterestAnnual + state.fdInterestAnnual))}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-text-primary">
                    ₹{fmt(newRes.taxableIncome + newDeductionsSum - (state.savingsInterestAnnual + state.fdInterestAnnual))}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Standard Deduction</td>
                  <td className="px-4 py-3 text-right font-mono text-error">-₹{fmt(oldRes.deductions.standardDeduction)}</td>
                  <td className="px-4 py-3 text-right font-mono text-error">-₹{fmt(newRes.standardDeduction)}</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">HRA Exemption (Sec 10)</td>
                  <td className="px-4 py-3 text-right font-mono text-error">
                    {oldRes.deductions.hraExemption > 0 ? `-₹${fmt(oldRes.deductions.hraExemption)}` : '—'}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-text-muted">—</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Professional Tax (Sec 16)</td>
                  <td className="px-4 py-3 text-right font-mono text-error">
                    {oldRes.deductions.professionalTax > 0 ? `-₹${fmt(oldRes.deductions.professionalTax)}` : '—'}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-text-muted">—</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Section 80C Investments</td>
                  <td className="px-4 py-3 text-right font-mono text-error">
                    {oldRes.deductions.total80C > 0 ? `-₹${fmt(oldRes.deductions.total80C)}` : '—'}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-text-muted">—</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Section 80D Health Insurance</td>
                  <td className="px-4 py-3 text-right font-mono text-error">
                    {oldRes.deductions.deduction80D > 0 ? `-₹${fmt(oldRes.deductions.deduction80D)}` : '—'}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-text-muted">—</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Home Loan Interest (Sec 24b)</td>
                  <td className="px-4 py-3 text-right font-mono text-error">
                    {state.homeLoanInterestAnnual > 0 ? `-₹${fmt(Math.min(state.homeLoanInterestAnnual, 200000))}` : '—'}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-text-muted">—</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Employer NPS (Sec 80CCD 2)</td>
                  <td className="px-4 py-3 text-right font-mono text-error">
                    {oldRes.deductions.deduction80CCD2 > 0 ? `-₹${fmt(oldRes.deductions.deduction80CCD2)}` : '—'}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-error">
                    {newRes.deduction80CCD2 > 0 ? `-₹${fmt(newRes.deduction80CCD2)}` : '—'}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Voluntary NPS (Sec 80CCD 1B)</td>
                  <td className="px-4 py-3 text-right font-mono text-error">
                    {oldRes.deductions.deduction80CCD1B > 0 ? `-₹${fmt(oldRes.deductions.deduction80CCD1B)}` : '—'}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-text-muted">—</td>
                </tr>
                <tr className="bg-brand/5 font-bold text-text-primary text-sm">
                  <td className="px-4 py-3">Net Taxable Income</td>
                  <td className="px-4 py-3 text-right font-mono">₹{fmt(oldRes.taxableIncome)}</td>
                  <td className="px-4 py-3 text-right font-mono">₹{fmt(newRes.taxableIncome)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Section D: Grouped Slab Bar Chart */}
        <SlabBarChart
          oldSlabs={oldRes.slabBreakdown}
          newSlabs={newRes.slabBreakdown}
        />

        {/* Section C: Slab Breakdown Tables */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <SlabTable
            slabs={oldRes.slabBreakdown}
            regime="Old Regime"
            taxBeforeRebate={oldRes.taxBeforeRebate}
            rebate87A={oldRes.rebate87A}
            cess={oldRes.cess}
            totalTax={oldRes.totalTax}
          />
          <SlabTable
            slabs={newRes.slabBreakdown}
            regime="New Regime"
            taxBeforeRebate={newRes.taxBeforeRebate}
            rebate87A={newRes.rebate87A}
            marginalRelief={newRes.marginalRelief}
            cess={newRes.cess}
            totalTax={newRes.totalTax}
          />
        </div>

        {/* Section E: What Influenced Your Result (Insights) */}
        {insights.length > 0 && (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider">What Influenced Your Result</h3>
              <p className="text-xs text-text-secondary">Key factors explaining why one regime performs better for you.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {insights.map((ins, idx) => (
                <InsightCard
                  key={idx}
                  icon={ins.icon}
                  title={ins.title}
                  body={ins.body}
                  impact={ins.impact}
                  regime={ins.regime}
                />
              ))}
            </div>
          </div>
        )}

        {/* Section F: Practical Suggestions */}
        {suggestions.length > 0 && (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider">How to Reduce Your Tax Further</h3>
              <p className="text-xs text-text-secondary">Personalized actions to optimize your savings based on your entries.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {suggestions.map((sug) => (
                <SuggestionCard
                  key={sug.id}
                  icon={sug.icon}
                  title={sug.title}
                  body={sug.body}
                  potentialSaving={sug.potentialSaving}
                />
              ))}
            </div>
          </div>
        )}

        {/* Footer info links */}
        <div className="text-center text-xs text-text-muted space-y-1 py-4">
          <p>⚠️ All calculations based on Finance Act 2025 and subject to changes by the Income Tax Department.</p>
          <p>Need specialized tax advice? Consult a qualified Chartered Accountant.</p>
        </div>
      </div>
    </div>
  )
}
