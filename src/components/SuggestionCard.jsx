import React from 'react'
import { fmt } from '../engine/insightsEngine'

export default function SuggestionCard({ icon, title, body, potentialSaving }) {
  const showSaving = potentialSaving > 0

  return (
    <div className="border border-amber-100 rounded-2xl p-5 bg-amber-50/15 shadow-sm hover:shadow-md transition-all flex flex-col justify-between hover:border-amber-200">
      <div>
        <div className="flex items-center justify-between gap-4 mb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{icon}</span>
            <h4 className="text-sm font-bold text-text-primary">{title}</h4>
          </div>
          {showSaving && (
            <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-200 font-extrabold px-2.5 py-1 rounded-full uppercase">
              Save up to ₹{fmt(potentialSaving)}
            </span>
          )}
        </div>
        <p className="text-xs text-text-secondary leading-relaxed">{body}</p>
      </div>
      <div className="mt-4 pt-3 border-t border-amber-100/50 text-[10px] text-amber-800 font-medium">
        🎯 Actionable next-step you can take to lower your liability.
      </div>
    </div>
  )
}
