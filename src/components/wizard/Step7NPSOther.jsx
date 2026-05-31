import React from 'react'
import ToggleCard from '../ToggleCard'
import CurrencyInput from '../CurrencyInput'
import FAQAccordion from '../FAQAccordion'
import { fmt } from '../../engine/insightsEngine'

export default function Step7NPSOther({ state, onChange, onBack, onComplete }) {
  const isFormValid =
    state.hasEmployerNPS !== null &&
    state.hasSelfNPS !== null &&
    state.hasInterestIncome !== null &&
    state.hasProfessionalTax !== null &&
    (!state.hasEmployerNPS || Number(state.employerNPSMonthly || 0) > 0) &&
    (!state.hasSelfNPS || Number(state.selfNPSAnnual || 0) > 0) &&
    (!state.hasInterestIncome || (
      Number(state.savingsInterestAnnual || 0) > 0 || Number(state.fdInterestAnnual || 0) > 0
    )) &&
    (!state.hasProfessionalTax || Number(state.professionalTaxAnnual || 0) > 0)

  const faqItems = [
    {
      question: 'What is the difference between Employer NPS (80CCD 2) and Voluntary NPS (80CCD 1B)?',
      answer: 'Employer NPS contribution (up to 14% of your Basic salary) is deductible under Section 80CCD(2) and is available in BOTH regimes! Voluntary self-contribution in NPS is deductible up to ₹50,000 under Section 80CCD(1B) and is available ONLY in the Old Regime.'
    },
    {
      question: 'How is other interest income taxed?',
      answer: 'Under the Old Regime, you get a tax deduction of up to ₹10,000 on savings account interest under Section 80TTA (for under 60). Senior citizens (60+) get an enhanced limit of ₹1,00,000 covering savings, RD, and FD interest under Section 80TTB. In the New Regime, all interest income is fully taxable.'
    },
    {
      question: 'What is the Professional Tax cap?',
      answer: 'Professional tax is a small tax levied by state governments. Any Professional Tax deducted by your employer is fully deductible from salary under Section 16(iii) under the Old Regime, capped at the legal maximum of ₹2,500/year.'
    }
  ]

  const basicSalaryAnnual = Number(state.monthlyBasicSalary || 0) * 12
  const employerNpsAnnual = Number(state.employerNPSMonthly || 0) * 12
  const npsCap = basicSalaryAnnual * 0.14
  const employerNpsCapped = employerNpsAnnual > npsCap

  const voluntaryNpsVal = Number(state.selfNPSAnnual || 0)
  const voluntaryNpsCapped = voluntaryNpsVal > 50000

  const professionalTaxVal = Number(state.professionalTaxAnnual || 0)
  const professionalTaxCapped = professionalTaxVal > 2500

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-text-primary mb-1">NPS & Other Declarations</h2>
        <p className="text-xs text-text-secondary">Almost done! Declare NPS contributions, other interest incomes, and professional taxes.</p>
      </div>

      <div className="space-y-6">
        {/* Employer NPS */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-text-primary uppercase tracking-wider block">Does your employer contribute to NPS? (Section 80CCD 2)</label>
          <ToggleCard
            id="has-employer-nps"
            label="Employer NPS"
            value={state.hasEmployerNPS}
            onChange={(val) => onChange({ hasEmployerNPS: val, employerNPSMonthly: val ? 3000 : 0 })}
            icon="🏢"
          />
          {state.hasEmployerNPS && (
            <div className="bg-bg-subtle border border-border p-4 rounded-2xl shadow-sm space-y-3 animate-fadeIn">
              <div className="flex items-center justify-between space-x-4">
                <span className="text-xs font-semibold text-text-secondary whitespace-nowrap">Monthly Employer NPS:</span>
                <div className="w-48">
                  <CurrencyInput
                    id="employer-nps"
                    value={state.employerNPSMonthly}
                    onChange={(val) => onChange({ employerNPSMonthly: val })}
                    placeholder="e.g. 3,000"
                  />
                </div>
              </div>
              {employerNpsCapped && (
                <p className="text-[10px] text-warning font-semibold">
                  ⚠️ Capped at 14% of Basic Salary (₹{fmt(npsCap)}/year equivalent).
                </p>
              )}
            </div>
          )}
        </div>

        {/* Self NPS */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-text-primary uppercase tracking-wider block">Do you make voluntary NPS contributions yourself? (Section 80CCD 1B)</label>
          <ToggleCard
            id="has-self-nps"
            label="Voluntary NPS"
            value={state.hasSelfNPS}
            onChange={(val) => onChange({ hasSelfNPS: val, selfNPSAnnual: val ? 30000 : 0 })}
            icon="🧾"
          />
          {state.hasSelfNPS && (
            <div className="bg-bg-subtle border border-border p-4 rounded-2xl shadow-sm space-y-3 animate-fadeIn">
              <div className="flex items-center justify-between space-x-4">
                <span className="text-xs font-semibold text-text-secondary whitespace-nowrap">Annual NPS Contribution:</span>
                <div className="w-48">
                  <CurrencyInput
                    id="self-nps"
                    value={state.selfNPSAnnual}
                    onChange={(val) => onChange({ selfNPSAnnual: val })}
                    placeholder="e.g. 30,000"
                  />
                </div>
              </div>
              {voluntaryNpsCapped && (
                <p className="text-[10px] text-warning font-semibold">
                  ⚠️ Capped at ₹50,000 maximum legal limit under Section 80CCD(1B).
                </p>
              )}
            </div>
          )}
        </div>

        {/* Other Interest Income */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-text-primary uppercase tracking-wider block">Do you earn savings or FD interest income?</label>
          <ToggleCard
            id="has-interest"
            label="Interest Income"
            value={state.hasInterestIncome}
            onChange={(val) => onChange({ hasInterestIncome: val, savingsInterestAnnual: val ? 5000 : 0, fdInterestAnnual: val ? 10000 : 0 })}
            icon="📈"
          />
          {state.hasInterestIncome && (
            <div className="bg-bg-subtle border border-border p-4 rounded-2xl shadow-sm space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between space-x-4">
                <span className="text-xs font-semibold text-text-secondary">Annual Savings Interest:</span>
                <div className="w-48">
                  <CurrencyInput
                    id="savings-interest"
                    value={state.savingsInterestAnnual}
                    onChange={(val) => onChange({ savingsInterestAnnual: val })}
                    placeholder="e.g. 8,000"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between space-x-4">
                <span className="text-xs font-semibold text-text-secondary">Annual Fixed Deposit Interest:</span>
                <div className="w-48">
                  <CurrencyInput
                    id="fd-interest"
                    value={state.fdInterestAnnual}
                    onChange={(val) => onChange({ fdInterestAnnual: val })}
                    placeholder="e.g. 15,000"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Professional Tax */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-text-primary uppercase tracking-wider block">Does your employer deduct Professional Tax?</label>
          <ToggleCard
            id="has-pt"
            label="Professional Tax"
            value={state.hasProfessionalTax}
            onChange={(val) => onChange({ hasProfessionalTax: val, professionalTaxAnnual: val ? 2400 : 0 })}
            icon="⚖️"
          />
          {state.hasProfessionalTax && (
            <div className="bg-bg-subtle border border-border p-4 rounded-2xl shadow-sm space-y-3 animate-fadeIn">
              <div className="flex items-center justify-between space-x-4">
                <span className="text-xs font-semibold text-text-secondary whitespace-nowrap">Annual Professional Tax:</span>
                <div className="w-48">
                  <CurrencyInput
                    id="professional-tax"
                    value={state.professionalTaxAnnual}
                    onChange={(val) => onChange({ professionalTaxAnnual: val })}
                    placeholder="e.g. 2,400"
                  />
                </div>
              </div>
              {professionalTaxCapped && (
                <p className="text-[10px] text-warning font-semibold">
                  ⚠️ Capped at legal maximum ₹2,500/year.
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
          onClick={onComplete}
          className={`px-6 py-2.5 rounded-lg text-white font-semibold transition-all bg-success hover:bg-success/90 shadow-md hover:shadow-lg`}
        >
          See My Results →
        </button>
      </div>
    </div>
  )
}
