import React from 'react'
import { fmt } from '../engine/insightsEngine'

export default function SlabTable({
  slabs = [],
  regime = 'Old Regime',
  taxBeforeRebate = 0,
  rebate87A = 0,
  marginalRelief = 0,
  cess = 0,
  totalTax = 0
}) {
  return (
    <div className="bg-white border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between">
      <div className="bg-bg-subtle px-5 py-4 border-b border-border">
        <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider">{regime} Slab Breakdown</h3>
      </div>
      
      <table className="w-full text-left border-collapse text-xs">
        <thead>
          <tr className="bg-bg-subtle/50 text-text-secondary border-b border-border font-bold">
            <th className="px-5 py-2.5">Income Slab</th>
            <th className="px-5 py-2.5 text-center">Rate</th>
            <th className="px-5 py-2.5 text-right">Tax Component</th>
          </tr>
        </thead>
        <tbody>
          {slabs.map((row, i) => {
            const isActive = row.tax > 0
            return (
              <tr 
                key={i} 
                className={`border-b border-border/50 transition-colors ${
                  isActive ? 'bg-brand/5 font-semibold text-brand' : 'text-text-secondary'
                }`}
              >
                <td className="px-5 py-2.5">{row.slab}</td>
                <td className="px-5 py-2.5 text-center">{Math.round(row.rate * 100)}%</td>
                <td className="px-5 py-2.5 text-right font-mono">₹{fmt(row.tax)}</td>
              </tr>
            )
          })}
        </tbody>
      </table>

      {/* Summary calculations */}
      <div className="p-5 bg-bg-subtle/40 space-y-2 border-t border-border font-medium text-xs text-text-secondary">
        <div className="flex justify-between items-center">
          <span>Tax before rebate:</span>
          <span className="font-mono text-text-primary">₹{fmt(taxBeforeRebate)}</span>
        </div>
        {rebate87A > 0 && (
          <div className="flex justify-between items-center text-success">
            <span>Section 87A Rebate:</span>
            <span className="font-mono font-bold">-₹{fmt(rebate87A)}</span>
          </div>
        )}
        {marginalRelief > 0 && (
          <div className="flex justify-between items-center text-success">
            <span>Marginal Relief:</span>
            <span className="font-mono font-bold">-₹{fmt(marginalRelief)}</span>
          </div>
        )}
        <div className="flex justify-between items-center">
          <span>Health & Education Cess (4%):</span>
          <span className="font-mono text-text-primary">+₹{fmt(cess)}</span>
        </div>
        <div className="flex justify-between items-center pt-2 border-t border-border/80 text-sm font-bold text-text-primary">
          <span>Total Tax:</span>
          <span className="font-mono text-xl text-brand">₹{fmt(totalTax)}</span>
        </div>
      </div>
    </div>
  )
}
