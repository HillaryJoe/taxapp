import React from 'react'
import CurrencyInput from '../CurrencyInput'
import ToggleCard from '../ToggleCard'
import FAQAccordion from '../FAQAccordion'
import { fmt } from '../../engine/insightsEngine'

export default function Step3HRA({ state, onChange, onNext, onBack }) {
  // Derive gross annual salary for basic calculation estimation
  const monthlyInhand = Number(state.monthlyInhand || 0)
  const monthlyPF = state.hasPF ? Number(state.monthlyPF || 0) : 0
  const monthlyTDS = state.hasTDS ? Number(state.monthlyTDS || 0) : 0
  const annualGross = (monthlyInhand + monthlyPF + monthlyTDS) * 12
  const estBasicMonthly = Math.round((annualGross * 0.40) / 12)

  const handleBasicEstimate = () => {
    onChange({ monthlyBasicSalary: estBasicMonthly })
  }

  const faqItems = [
    {
      question: 'What is HRA and who is eligible?',
      answer: 'House Rent Allowance (HRA) is a component of your salary given by your employer to cover rental expenses. You are only eligible to claim an HRA tax exemption if you actually live in rented accommodation and pay rent.'
    },
    {
      question: 'What is Basic Salary and why do we ask for it?',
      answer: 'Your HRA exemption depends heavily on your "Basic Salary" (specifically, Rent paid minus 10% of Basic). Your basic salary is a line-item on your salary slip, usually comprising 40% to 50% of your gross pay.'
    },
    {
      question: 'Can I claim HRA if I pay rent to my parents?',
      answer: 'Yes! You can claim HRA by renting from parents, provided you pay them via bank transfer, have a written rent agreement, and they declare this rent as income on their tax returns.'
    }
  ]

  // Cross field warnings (§13.3)
  let basicWarning = null
  let rentInfo = null

  const basicNum = Number(state.monthlyBasicSalary || 0)
  const hraNum = Number(state.monthlyHRAReceived || 0)
  const rentNum = Number(state.monthlyRent || 0)

  if (state.hasHRA && basicNum > 0 && hraNum > basicNum * 0.50) {
    basicWarning = '⚠️ Your monthly HRA is greater than 50% of your basic salary. Please verify.'
  }

  if (state.isRenting && basicNum > 0 && rentNum > 0 && rentNum < basicNum * 0.02) {
    rentInfo = 'ℹ️ Your rent is less than 2% of your basic salary. Your HRA exemption will be very low.'
  }

  // Section 80GG note trigger
  const show80GGNote = state.hasHRA === false && state.isRenting === true

  // Form validation
  const needsHRAFields = state.hasHRA === true
  const needsRentFields = state.isRenting === true

  const isFormValid =
    state.hasHRA !== null &&
    state.isRenting !== null &&
    (!needsHRAFields || (hraNum > 0 && basicNum > 0)) &&
    (!needsRentFields || rentNum > 0)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-text-primary mb-1">House Rent Allowance (HRA)</h2>
        <p className="text-xs text-text-secondary">Tell us about HRA allowance from your employer and your rental expenses.</p>
      </div>

      {/* HRA Allowance Toggle */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-text-primary uppercase tracking-wider block">Does your employer provide HRA in your salary slip?</label>
        <ToggleCard
          id="has-hra"
          label="HRA component"
          description="allowance in salary sheet"
          value={state.hasHRA}
          onChange={(val) => onChange({ hasHRA: val, monthlyHRAReceived: val ? 10000 : 0, monthlyBasicSalary: val ? estBasicMonthly : 0 })}
          icon="🏢"
        />

        {state.hasHRA && (
          <div className="space-y-4 bg-bg-subtle border border-border p-4 rounded-2xl shadow-sm animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-text-secondary">Monthly HRA Received:</span>
                <CurrencyInput
                  id="monthly-hra"
                  value={state.monthlyHRAReceived}
                  onChange={(val) => onChange({ monthlyHRAReceived: val })}
                  placeholder="e.g. 20,000"
                />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-semibold text-text-secondary">Monthly Basic Salary:</span>
                <div className="flex items-center space-x-2">
                  <div className="flex-1">
                    <CurrencyInput
                      id="monthly-basic"
                      value={state.monthlyBasicSalary}
                      onChange={(val) => onChange({ monthlyBasicSalary: val })}
                      placeholder="e.g. 40,000"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleBasicEstimate}
                    className="text-[10px] text-brand hover:underline font-bold whitespace-nowrap"
                  >
                    Estimate (₹{fmt(estBasicMonthly)})
                  </button>
                </div>
              </div>
            </div>
            {basicWarning && <p className="text-xs text-warning font-medium">{basicWarning}</p>}
          </div>
        )}
      </div>

      {/* Renting Toggle */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-text-primary uppercase tracking-wider block">Do you currently live in a rented accommodation?</label>
        <ToggleCard
          id="is-renting"
          label="Rent payment"
          description="paying monthly house rent"
          value={state.isRenting}
          onChange={(val) => onChange({ isRenting: val, monthlyRent: val ? 12000 : 0 })}
          icon="🏠"
        />

        {state.isRenting && (
          <div className="bg-bg-subtle border border-border p-4 rounded-2xl shadow-sm space-y-3 animate-fadeIn">
            <div className="flex items-center justify-between space-x-4">
              <span className="text-xs font-semibold text-text-secondary">Monthly Rent Paid:</span>
              <div className="w-48">
                <CurrencyInput
                  id="monthly-rent"
                  value={state.monthlyRent}
                  onChange={(val) => onChange({ monthlyRent: val })}
                  placeholder="e.g. 18,000"
                />
              </div>
            </div>

            {/* City Echo display */}
            <p className="text-xs text-text-secondary mt-1">
              📍 We'll use your profile city: <strong className="text-text-primary">{state.cityName} ({state.city === 'metro' ? 'Metro — 50%' : 'Non-Metro — 40%'} rules apply)</strong>.
            </p>

            {rentInfo && <p className="text-xs text-brand font-medium">{rentInfo}</p>}
          </div>
        )}
      </div>

      {/* 80GG Alert */}
      {show80GGNote && (
        <div className="bg-warning/5 border border-warning/20 p-4 rounded-2xl text-xs text-text-secondary leading-normal animate-fadeIn">
          💡 <strong>Tax Tip: Section 80GG Deduction</strong><br />
          Since you pay rent but do not receive HRA from your employer, you are eligible to claim a deduction of up to <strong>₹60,000/year</strong> under Section 80GG in the old regime. We will compute this benefit for you automatically!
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
          onClick={onNext}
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
