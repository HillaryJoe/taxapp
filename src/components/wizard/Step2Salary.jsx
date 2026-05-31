import React from 'react'
import CurrencyInput from '../CurrencyInput'
import ToggleCard from '../ToggleCard'
import FAQAccordion from '../FAQAccordion'
import { fmt } from '../../engine/insightsEngine'

export default function Step2Salary({ state, onChange, onNext, onBack }) {
  const handlePFChange = (value) => {
    onChange({ hasPF: value, monthlyPF: value ? 1800 : 0 })
  }

  const handleTDSChange = (value) => {
    onChange({ hasTDS: value, monthlyTDS: value ? 5000 : 0 })
  }

  const monthlyPFVal = state.hasPF ? Number(state.monthlyPF || 0) : 0
  const monthlyTDSVal = state.hasTDS ? Number(state.monthlyTDS || 0) : 0
  const monthlyInhandVal = Number(state.monthlyInhand || 0)

  const grossMonthly = monthlyInhandVal + monthlyPFVal + monthlyTDSVal
  const annualGross = grossMonthly * 12

  const faqItems = [
    {
      question: 'What is the difference between Take-Home and Gross Salary?',
      answer: 'Your take-home (in-hand) salary is the actual amount credited to your bank account every month. Your gross salary is the pre-tax salary before deductions like Provident Fund (PF), Professional Tax, and Income Tax (TDS).'
    },
    {
      question: 'Why do we ask for PF and TDS to calculate Gross?',
      answer: 'Most calculators force you to look up your CTC or Gross Salary. Instead, we reverse-engineer your Gross Salary by adding back the standard items deducted from your monthly payslip: your Provident Fund (PF) and the TDS tax cut.'
    },
    {
      question: 'What is the ₹1,800/month PF default?',
      answer: 'Under the standard EPF rules, many employers cap the mandatory PF contribution at 12% of ₹15,000 basic salary, which works out to exactly ₹1,800/month. If you are unsure of your exact PF, using this smart default is usually highly accurate.'
    }
  ]

  // Enforce monthly inhand validation rules (§13)
  let error = null
  if (state.monthlyInhand !== null && state.monthlyInhand !== undefined) {
    if (state.monthlyInhand < 5000) {
      error = 'This seems very low. Minimum ₹5,000 take-home is enforced.'
    } else if (state.monthlyInhand > 2500000) {
      error = 'Please enter a monthly take-home salary below ₹25,00,000.'
    }
  }

  const isFormValid = state.monthlyInhand && !error

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-text-primary mb-1">Your Monthly Earnings</h2>
        <p className="text-xs text-text-secondary">We reverse-engineer your gross salary starting from what actually enters your bank account.</p>
      </div>

      {/* Monthly In-hand Input */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-text-primary uppercase tracking-wider block">Monthly Take-Home (In-Hand)</label>
        <CurrencyInput
          id="monthly-inhand"
          value={state.monthlyInhand}
          onChange={(val) => onChange({ monthlyInhand: val })}
          placeholder="e.g. 85,000"
          error={error}
          helperText="The exact net credit on your monthly bank statement."
        />
      </div>

      {/* PF Toggle and Input */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-text-primary uppercase tracking-wider block">Does your employer deduct Provident Fund (PF)?</label>
        <ToggleCard
          id="has-pf"
          label="Provident Fund"
          description="employee EPF share"
          value={state.hasPF}
          onChange={handlePFChange}
          icon="🏦"
        />
        {state.hasPF && (
          <div className="mt-3 flex items-center space-x-3 bg-bg-subtle border border-border p-3 rounded-xl animate-fadeIn">
            <span className="text-xs font-medium text-text-secondary whitespace-nowrap">Monthly PF Amount:</span>
            <div className="flex-1 max-w-[200px] flex items-center space-x-2">
              <CurrencyInput
                id="monthly-pf"
                value={state.monthlyPF}
                onChange={(val) => onChange({ monthlyPF: val })}
                placeholder="1,800"
              />
              <button
                type="button"
                onClick={() => onChange({ monthlyPF: 1800 })}
                className="text-[10px] text-brand hover:underline font-bold whitespace-nowrap"
              >
                Use ₹1,800
              </button>
            </div>
          </div>
        )}
      </div>

      {/* TDS Toggle and Input */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-text-primary uppercase tracking-wider block">Is TDS (tax) deducted from your monthly salary?</label>
        <ToggleCard
          id="has-tds"
          label="TDS"
          description="monthly income tax deduction"
          value={state.hasTDS}
          onChange={handleTDSChange}
          icon="💸"
        />
        {state.hasTDS && (
          <div className="mt-3 flex items-center space-x-3 bg-bg-subtle border border-border p-3 rounded-xl animate-fadeIn">
            <span className="text-xs font-medium text-text-secondary whitespace-nowrap">Monthly TDS Amount:</span>
            <div className="flex-1 max-w-[200px]">
              <CurrencyInput
                id="monthly-tds"
                value={state.monthlyTDS}
                onChange={(val) => onChange({ monthlyTDS: val })}
                placeholder="e.g. 8,000"
              />
            </div>
          </div>
        )}
      </div>

      {/* Derived Gross Income Info Box */}
      {isFormValid && (
        <div className="bg-success/5 border border-success/20 p-4 rounded-2xl shadow-sm space-y-1 animate-fadeIn">
          <div className="flex justify-between items-center text-xs text-text-secondary font-medium">
            <span>Derived Gross Salary (Monthly):</span>
            <span className="text-text-primary font-semibold">₹{fmt(grossMonthly)}</span>
          </div>
          <div className="flex justify-between items-center text-sm text-text-primary font-bold">
            <span>Annual Gross Salary (CTC approx):</span>
            <span className="text-success">₹{fmt(annualGross)}</span>
          </div>
        </div>
      )}

      <FAQAccordion items={faqItems} />

      <div className="pt-4 flex justify-between">
        <button
          type="button"
          onClick={onBack}
          className="px-6 py-2.5 rounded-lg text-text-primary border border-border hover:bg-bg-subtle font-semibold transition-all"
        >
          ← Back
        </button>
        <button
          type="button"
          disabled={!isFormValid}
          onClick={() => {
            // Auto update context pre-fill for PF in Step 4
            onChange({ pf80C: monthlyPFVal * 12 })
            onNext()
          }}
          className={`px-6 py-2.5 rounded-lg text-white font-semibold transition-all ${
            isFormValid 
              ? 'bg-brand hover:bg-brand-hover shadow-md hover:shadow-lg' 
              : 'bg-text-muted cursor-not-allowed opacity-50'
          }`}
        >
          Next Step →
        </button>
      </div>
    </div>
  )
}
