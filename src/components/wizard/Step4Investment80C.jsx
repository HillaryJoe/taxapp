import React, { useState } from 'react'
import DeductionChecklist from '../DeductionChecklist'
import FAQAccordion from '../FAQAccordion'

export default function Step4Investment80C({ state, onChange, onNext, onBack }) {
  // We use local states to manage which checkmarks are selected
  // So that we can show amount inputs conditionally.
  const [activeItems, setActiveItems] = useState({
    pf80C: state.pf80C > 0,
    licPremium: state.licPremium > 0,
    ppfContribution: state.ppfContribution > 0,
    elssInvestment: state.elssInvestment > 0,
    nscInvestment: state.nscInvestment > 0,
    taxSavingFD: state.taxSavingFD > 0,
    homeLoanPrincipal: state.homeLoanPrincipal > 0,
    tuitionFees: state.tuitionFees > 0
  })

  const checklistItems = [
    {
      id: 'pf80C',
      label: 'Employee Provident Fund (EPF)',
      description: 'Your contribution subtracted from your salary monthly.',
      value: true, // Always true since pre-filled
      amount: state.pf80C,
      isPreFilled: true,
      isDisabled: true
    },
    {
      id: 'licPremium',
      label: 'Life Insurance Premium (LIC)',
      description: 'Annual premium payments paid for life insurance policies.',
      value: activeItems.licPremium,
      amount: state.licPremium,
      defaultAmount: 25000
    },
    {
      id: 'ppfContribution',
      label: 'Public Provident Fund (PPF)',
      description: 'Long-term government-backed tax-free savings account.',
      value: activeItems.ppfContribution,
      amount: state.ppfContribution,
      defaultAmount: 50000
    },
    {
      id: 'elssInvestment',
      label: 'Equity Linked Savings Scheme (ELSS)',
      description: 'Tax-saving mutual funds with a 3-year lock-in period.',
      value: activeItems.elssInvestment,
      amount: state.elssInvestment,
      defaultAmount: 100000
    },
    {
      id: 'nscInvestment',
      label: 'National Savings Certificate (NSC)',
      description: 'Post office savings certificates backed by government.',
      value: activeItems.nscInvestment,
      amount: state.nscInvestment,
      defaultAmount: 20000
    },
    {
      id: 'taxSavingFD',
      label: 'Tax-Saving Fixed Deposit',
      description: '5-year bank fixed deposits offering tax benefits.',
      value: activeItems.taxSavingFD,
      amount: state.taxSavingFD,
      defaultAmount: 50000
    },
    {
      id: 'homeLoanPrincipal',
      label: 'Home Loan Principal Repayment',
      description: 'The principal component of your home loan EMIs.',
      value: activeItems.homeLoanPrincipal,
      amount: state.homeLoanPrincipal,
      defaultAmount: 80000
    },
    {
      id: 'tuitionFees',
      label: 'Children Tuition Fees',
      description: 'School/university tuition fees paid for up to two children.',
      value: activeItems.tuitionFees,
      amount: state.tuitionFees,
      defaultAmount: 30000
    }
  ]

  const handleToggle = (id, val) => {
    setActiveItems({ ...activeItems, [id]: val })
    if (!val) {
      onChange({ [id]: 0 })
    }
  }

  const handleAmountChange = (id, val) => {
    onChange({ [id]: val || 0 })
  }

  const faqItems = [
    {
      question: 'What is Section 80C and how does it work?',
      answer: 'Section 80C is the most popular tax deduction section. It lets you subtract up to ₹1,50,000 from your taxable income under the Old Regime by investing in specified schemes. It is completely unavailable under the New Regime.'
    },
    {
      question: 'Can I invest more than ₹1,50,000 in Section 80C?',
      answer: 'Yes, you can invest as much as you like, but the legal tax deduction cap is strictly capped at ₹1,50,000 per year. Any amount above this limit will not reduce your tax liability under the Old Regime.'
    },
    {
      question: 'Why is my EPF (PF) already pre-filled and locked?',
      answer: 'Since you already told us that your employer cuts PF from your salary monthly in Step 2, we have automatically calculated your annual PF contribution (monthly PF × 12) and added it to your 80C bucket to save you time!'
    }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-text-primary mb-1">Section 80C Tax-Saving Investments</h2>
        <p className="text-xs text-text-secondary">Select all savings and investment options you have utilized this year (eligible for Old Regime only).</p>
      </div>

      <DeductionChecklist
        items={checklistItems}
        onToggle={handleToggle}
        onAmountChange={handleAmountChange}
        limit={150000}
      />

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
          onClick={onNext}
          className="px-6 py-2.5 rounded-lg text-white font-semibold transition-all bg-brand hover:bg-brand-hover shadow-md hover:shadow-lg"
        >
          Next Step →
        </button>
      </div>
    </div>
  )
}
