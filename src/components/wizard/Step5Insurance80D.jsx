import React from 'react'
import ToggleCard from '../ToggleCard'
import CurrencyInput from '../CurrencyInput'
import FAQAccordion from '../FAQAccordion'
import { fmt } from '../../engine/insightsEngine'

export default function Step5Insurance80D({ state, onChange, onNext, onBack }) {
  const isFormValid =
    state.hasSelfHealthInsurance !== null &&
    state.hasParentsInsurance !== null &&
    (!state.hasSelfHealthInsurance || Number(state.selfInsurancePremium || 0) > 0) &&
    (!state.hasParentsInsurance || Number(state.parentsInsurancePremium || 0) > 0)

  const faqItems = [
    {
      question: 'What are the deduction limits under Section 80D?',
      answer: 'For self, spouse, and children, the tax deduction is capped at ₹25,000 (increases to ₹50,000 if you or your spouse is 60+). For parents, you get an additional ₹25,000 deduction (which increases to ₹50,000 if parents are senior citizens).'
    },
    {
      question: 'Can I claim tax benefits if my senior parents do not have insurance but I pay their medical bills?',
      answer: 'Yes! If your parents are senior citizens (60+) and do not have health insurance, any actual medical expenditures paid by you for their health can be claimed as a deduction under Section 80D up to ₹50,000 per year.'
    }
  ]

  // Calculate actual deduction limits for display
  const selfLimit = state.age === 'below60' ? 25000 : 50000
  const parentsLimit = state.parentsAreSenior ? 50000 : 25000
  const actualSelfDeduction = Math.min(Number(state.selfInsurancePremium || 0), selfLimit)
  const actualParentsDeduction = Math.min(Number(state.parentsInsurancePremium || 0), parentsLimit)
  const total80DDeduction = actualSelfDeduction + actualParentsDeduction

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-text-primary mb-1">Section 80D Health Insurance</h2>
        <p className="text-xs text-text-secondary">Deduct health insurance premiums paid for yourself, family, and parents (Old Regime benefit).</p>
      </div>

      <div className="space-y-6">
        {/* Self Health Insurance */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-text-primary uppercase tracking-wider block">Do you pay health insurance premium for yourself/family?</label>
          <ToggleCard
            id="has-self-insurance"
            label="Self premium"
            value={state.hasSelfHealthInsurance}
            onChange={(val) => onChange({ hasSelfHealthInsurance: val, selfInsurancePremium: val ? 15000 : 0 })}
            icon="🛡️"
          />
          {state.hasSelfHealthInsurance && (
            <div className="bg-bg-subtle border border-border p-4 rounded-2xl shadow-sm animate-fadeIn flex flex-col md:flex-row md:items-center justify-between gap-4">
              <span className="text-xs font-semibold text-text-secondary whitespace-nowrap">Annual Premium:</span>
              <div className="w-full md:w-48 flex items-center space-x-2">
                <CurrencyInput
                  id="self-insurance-premium"
                  value={state.selfInsurancePremium}
                  onChange={(val) => onChange({ selfInsurancePremium: val })}
                  placeholder="e.g. 15,000"
                />
              </div>
              {Number(state.selfInsurancePremium || 0) > selfLimit && (
                <span className="text-[10px] text-warning font-semibold leading-normal block w-full md:w-auto">
                  ⚠️ Capped at ₹{fmt(selfLimit)}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Parents Health Insurance */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-text-primary uppercase tracking-wider block">Do you pay health insurance premium or medical bills for your parents?</label>
          <ToggleCard
            id="has-parents-insurance"
            label="Parents premium"
            value={state.hasParentsInsurance}
            onChange={(val) => onChange({ hasParentsInsurance: val, parentsInsurancePremium: val ? 25000 : 0 })}
            icon="❤️"
          />
          {state.hasParentsInsurance && (
            <div className="bg-bg-subtle border border-border p-4 rounded-2xl shadow-sm space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between space-x-4">
                <span className="text-xs font-semibold text-text-secondary">Annual Premium / Bills:</span>
                <div className="w-48">
                  <CurrencyInput
                    id="parents-insurance-premium"
                    value={state.parentsInsurancePremium}
                    onChange={(val) => onChange({ parentsInsurancePremium: val })}
                    placeholder="e.g. 25,000"
                  />
                </div>
              </div>
              
              <div className="flex items-center justify-between space-x-4 pt-3 border-t border-border/50">
                <span className="text-xs font-semibold text-text-secondary">Are your parents senior citizens (60+)?</span>
                <button
                  type="button"
                  id="parents-senior-yes"
                  onClick={() => onChange({ parentsAreSenior: !state.parentsAreSenior })}
                  className={`px-4 py-2 rounded-lg border text-xs font-bold transition-all ${
                    state.parentsAreSenior
                      ? 'border-brand bg-brand/5 ring-1 ring-brand text-brand'
                      : 'border-border bg-white text-text-secondary hover:border-text-secondary/50'
                  }`}
                >
                  {state.parentsAreSenior ? '👴 Yes, Senior (limit ₹50K)' : 'No, under 60 (limit ₹25K)'}
                </button>
              </div>

              {Number(state.parentsInsurancePremium || 0) > parentsLimit && (
                <p className="text-[10px] text-warning font-semibold">
                  ⚠️ Capped at ₹{fmt(parentsLimit)} for parent deductions.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Live 80D Summary Box */}
        {total80DDeduction > 0 && (
          <div className="bg-success/5 border border-success/20 p-4 rounded-2xl shadow-sm flex justify-between items-center text-sm font-semibold text-text-primary animate-fadeIn">
            <span>Derived Section 80D Deduction (Old):</span>
            <span className="text-success font-bold">₹{fmt(total80DDeduction)}</span>
          </div>
        )}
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
