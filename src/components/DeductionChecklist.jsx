import React from 'react'
import CurrencyInput from './CurrencyInput'
import { fmt } from '../engine/insightsEngine'

export default function DeductionChecklist({
  items = [], // Array of { id, label, value, amount, defaultAmount, isPreFilled, isDisabled }
  onToggle,
  onAmountChange,
  limit = 150000
}) {
  const runningTotal = items.reduce((sum, item) => sum + (item.value ? Number(item.amount || 0) : 0), 0)
  const isCapped = runningTotal > limit
  const percent = Math.min(100, (runningTotal / limit) * 100)

  return (
    <div className="space-y-6">
      {/* Running Total Progress Bar */}
      <div className="bg-bg-subtle border border-border p-4 rounded-2xl shadow-sm">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-semibold text-text-secondary">Running Total:</span>
          <span className="text-sm font-bold text-text-primary">
            ₹{fmt(runningTotal)} / ₹{fmt(limit)}
          </span>
        </div>
        <div className="w-full bg-border rounded-full h-2 overflow-hidden">
          <div
            className={`h-2 rounded-full transition-all duration-300 ${
              isCapped ? 'bg-warning' : 'bg-brand'
            }`}
            style={{ width: `${percent}%` }}
          />
        </div>
        {isCapped && (
          <p className="text-[11px] text-warning font-semibold mt-2 flex items-center">
            ⚠️ Automatically capped at ₹{fmt(limit)} — the legal maximum allowed under Section 80C.
          </p>
        )}
      </div>

      {/* Item List */}
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className={`border rounded-xl p-4 transition-all ${
              item.value
                ? 'border-brand bg-brand/5 shadow-sm'
                : 'border-border bg-white hover:border-text-secondary/50'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1 pr-4">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-semibold text-text-primary">{item.label}</span>
                  {item.isPreFilled && (
                    <span className="bg-success/15 text-success text-[10px] font-bold px-1.5 py-0.5 rounded">
                      Pre-filled
                    </span>
                  )}
                </div>
                {item.description && (
                  <p className="text-xs text-text-secondary mt-1">{item.description}</p>
                )}
              </div>
              
              {/* Checkbox or Yes/No Toggle Switch */}
              <button
                type="button"
                id={`toggle-${item.id}`}
                disabled={item.isDisabled}
                onClick={() => onToggle(item.id, !item.value)}
                className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ring-2 ring-offset-2 ${
                  item.value ? 'bg-brand ring-brand' : 'bg-text-muted ring-transparent'
                } ${item.isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    item.value ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Amount Field (shown when value is true) */}
            {item.value && (
              <div className="mt-3 pt-3 border-t border-border/50 animate-fadeIn">
                <div className="flex items-center justify-between space-x-4">
                  <span className="text-xs font-medium text-text-secondary">Enter Amount:</span>
                  <div className="w-48 flex items-center space-x-2">
                    <CurrencyInput
                      id={`amount-${item.id}`}
                      value={item.amount}
                      onChange={(val) => onAmountChange(item.id, val)}
                      placeholder="0"
                      className="text-right"
                    />
                    {item.defaultAmount && !item.amount && (
                      <button
                        type="button"
                        onClick={() => onAmountChange(item.id, item.defaultAmount)}
                        className="text-[10px] text-brand hover:underline font-bold whitespace-nowrap"
                      >
                        Use ₹{fmt(item.defaultAmount)}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
