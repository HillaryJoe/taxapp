import React from 'react'
import ToggleCard from '../ToggleCard'
import CurrencyInput from '../CurrencyInput'
import FAQAccordion from '../FAQAccordion'
import { fmt } from '../../engine/insightsEngine'

export default function Step6HomeLoan({ state, onChange, onNext, onBack }) {
  const isFormValid =
    state.hasHomeLoan !== null &&
    (!state.hasHomeLoan || (
      Number(state.homeLoanInterestAnnual || 0) > 0 &&
      state.homePropertyType !== null &&
      (state.homePropertyType !== 'let_out' || Number(state.rentalIncomeAnnual || 0) > 0)
    ))

  const faqItems = [
    {
      question: 'Where can I find my annual home loan interest amount?',
      answer: 'Your home loan provider (bank or HDFC) issues an annual "Home Loan Interest Certificate" at the start or end of the financial year. This document specifies the exact breakdown of the Principal and Interest you will pay during the year.'
    },
    {
      question: 'How are self-occupied and let-out properties treated differently?',
      answer: 'For a self-occupied home, the old regime caps the deductible interest at ₹2,00,000 (which generates a house property loss to offset your salary). Rented (let-out) properties have no interest deduction cap in the old regime, and the net rental income (rent received minus 30% standard deduction minus interest paid) is added/subtracted to your income.'
    },
    {
      question: 'Are home loan benefits available in the New Regime?',
      answer: 'No. The New Regime does not allow any interest deduction for self-occupied homes (Section 24(b) is ₹0). However, if the property is rented (let-out), you can deduct the interest against rental income, but any net loss cannot offset your salaried income (it is treated as ₹0 loss).'
    }
  ]

  const interestVal = Number(state.homeLoanInterestAnnual || 0)
  const isCapped = state.homePropertyType === 'self_occupied' && interestVal > 200000
  const excessInterest = interestVal - 200000

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-text-primary mb-1">Section 24(b) Home Loan Interest</h2>
        <p className="text-xs text-text-secondary">Deduct annual interest payments made on home loans (Old Regime limits apply).</p>
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <label className="text-xs font-bold text-text-primary uppercase tracking-wider block">Do you have an active home loan on your residential property?</label>
          <ToggleCard
            id="has-home-loan"
            label="Home Loan"
            value={state.hasHomeLoan}
            onChange={(val) => onChange({ hasHomeLoan: val, homeLoanInterestAnnual: val ? 150000 : 0, homePropertyType: val ? 'self_occupied' : null })}
            icon="🏡"
          />

          {state.hasHomeLoan && (
            <div className="bg-bg-subtle border border-border p-4 rounded-2xl shadow-sm space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between space-x-4">
                <span className="text-xs font-semibold text-text-secondary">Annual Interest Paid:</span>
                <div className="w-48">
                  <CurrencyInput
                    id="loan-interest"
                    value={state.homeLoanInterestAnnual}
                    onChange={(val) => onChange({ homeLoanInterestAnnual: val })}
                    placeholder="e.g. 1,40,000"
                  />
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-border/50">
                <span className="text-xs font-semibold text-text-secondary block mb-1">Property occupancy type:</span>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    id="property-self"
                    onClick={() => onChange({ homePropertyType: 'self_occupied' })}
                    className={`p-3 rounded-xl border text-xs text-center transition-all ${
                      state.homePropertyType === 'self_occupied'
                        ? 'border-brand bg-brand/5 ring-1 ring-brand text-brand font-semibold'
                        : 'border-border bg-white text-text-secondary hover:border-text-secondary/50'
                    }`}
                  >
                    Self-Occupied
                  </button>
                  <button
                    type="button"
                    id="property-let"
                    onClick={() => onChange({ homePropertyType: 'let_out' })}
                    className={`p-3 rounded-xl border text-xs text-center transition-all ${
                      state.homePropertyType === 'let_out'
                        ? 'border-brand bg-brand/5 ring-1 ring-brand text-brand font-semibold'
                        : 'border-border bg-white text-text-secondary hover:border-text-secondary/50'
                    }`}
                  >
                    Let-Out (Rented)
                  </button>
                </div>
              </div>

              {state.homePropertyType === 'let_out' && (
                <div className="flex items-center justify-between space-x-4 pt-3 border-t border-border/50 animate-fadeIn">
                  <span className="text-xs font-semibold text-text-secondary">Annual Rental Income received:</span>
                  <div className="w-48">
                    <CurrencyInput
                      id="rental-income"
                      value={state.rentalIncomeAnnual}
                      onChange={(val) => onChange({ rentalIncomeAnnual: val })}
                      placeholder="e.g. 1,20,000"
                    />
                  </div>
                </div>
              )}

              {isCapped && (
                <p className="text-[11px] text-warning font-semibold leading-normal pt-1 flex items-center">
                  ⚠️ Your interest exceeds the ₹2L self-occupied cap under the old regime. Extra ₹{fmt(excessInterest)} will get ₹0 tax benefit.
                </p>
              )}
            </div>
          )}
        </div>
      </div>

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
