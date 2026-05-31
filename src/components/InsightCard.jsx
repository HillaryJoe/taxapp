import React from 'react'
import { fmt } from '../engine/insightsEngine'

export default function InsightCard({ icon, title, body, impact, regime }) {
  return (
    <div className={`border rounded-2xl p-5 bg-white shadow-sm flex flex-col justify-between transition-all hover:shadow-md ${
      regime === 'old' ? 'border-blue-100 hover:border-blue-200' : 'border-emerald-100 hover:border-emerald-200'
    }`}>
      <div>
        <div className="flex items-center justify-between gap-4 mb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{icon}</span>
            <h4 className="text-sm font-bold text-text-primary">{title}</h4>
          </div>
          {impact > 0 && (
            <span className={`text-[10px] font-extrabold px-2 py-1 rounded-full uppercase ${
              regime === 'old' 
                ? 'bg-blue-50 text-blue-600 border border-blue-100' 
                : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
            }`}>
              Saved ₹{fmt(impact)}
            </span>
          )}
        </div>
        <p className="text-xs text-text-secondary leading-relaxed">{body}</p>
      </div>
      {impact > 0 && (
        <div className="mt-4 pt-3 border-t border-slate-50 text-[10px] text-text-muted">
          💡 Reduces your {regime === 'old' ? 'Old' : 'New'} Regime tax by reducing taxable income.
        </div>
      )}
    </div>
  )
}
