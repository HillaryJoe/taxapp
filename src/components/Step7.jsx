import { useContext, useMemo } from 'react';
import { CalculatorContext } from '../context/CalculatorContext';
import { AlertCircle } from 'lucide-react';

export default function Step7() {
  const { state, updateField } = useContext(CalculatorContext);

  // Age determines interest deduction limits
  const age = state.age;
  const isBelow60 = age === 'below60';
  const isSenior = age === '60to79' || age === '80plus';

  // 80TTA (Below 60): Savings interest max ₹10K
  // 80TTB (60+): Savings + FD + RD max ₹50K
  const interestLimit = isBelow60 ? 10000 : isSenior ? 50000 : 0;
  const interestDeductible = useMemo(() => {
    const savingsInt = parseFloat(state.savingsInterestAnnual) || 0;
    const fdInt = parseFloat(state.fdInterestAnnual) || 0;
    const total = savingsInt + fdInt;
    return Math.min(total, interestLimit);
  }, [state.savingsInterestAnnual, state.fdInterestAnnual, interestLimit, isBelow60, isSenior]);

  const totalInterest = useMemo(() => {
    return (parseFloat(state.savingsInterestAnnual) || 0) + (parseFloat(state.fdInterestAnnual) || 0);
  }, [state.savingsInterestAnnual, state.fdInterestAnnual]);

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold text-slate-900 mb-2">Other Income & Deductions</h3>
        <p className="text-slate-600">
          NPS contributions, interest income, and professional tax. You're almost done!
        </p>
      </div>

      {/* NPS Section */}
      <div className="space-y-4 bg-slate-50 p-6 rounded-lg border border-slate-200">
        <h4 className="font-semibold text-slate-900">National Pension Scheme (NPS)</h4>

        {/* Employer NPS */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Employer NPS Contribution (Monthly)
            <span className="ml-2 text-xs font-normal text-slate-600">Section 80CCD(2)</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-3 text-lg text-slate-600">₹</span>
            <input
              type="number"
              value={state.employerNPSMonthly || ''}
              onChange={(e) => updateField('employerNPSMonthly', e.target.value)}
              placeholder="2000"
              className="w-full pl-10 pr-4 py-3 border-2 border-slate-200 rounded-lg focus:border-indigo-600 focus:outline-none"
            />
          </div>
          <p className="text-xs text-slate-600 mt-2">
            Deductible up to 14% of basic salary (auto-calculated later)
          </p>
        </div>

        {/* Self NPS */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Your Annual NPS Contribution
            <span className="ml-2 text-xs font-normal text-slate-600">Section 80CCD(1B)</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-3 text-lg text-slate-600">₹</span>
            <input
              type="number"
              value={state.selfNPSAnnual || ''}
              onChange={(e) => updateField('selfNPSAnnual', e.target.value)}
              placeholder="50000"
              className="w-full pl-10 pr-4 py-3 border-2 border-slate-200 rounded-lg focus:border-indigo-600 focus:outline-none"
            />
          </div>
          <p className="text-xs text-slate-600 mt-2">
            Counts under 80C (part of ₹1,50,000 limit). Extra ₹50K allowed under 80CCD(1B).
          </p>
        </div>
      </div>

      {/* Interest Income Section */}
      <div className="space-y-4 bg-slate-50 p-6 rounded-lg border border-slate-200">
        <h4 className="font-semibold text-slate-900">Interest Income & Deductions</h4>

        {/* Savings Interest */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Savings Account Interest (Annual)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-3 text-lg text-slate-600">₹</span>
            <input
              type="number"
              value={state.savingsInterestAnnual || ''}
              onChange={(e) => updateField('savingsInterestAnnual', e.target.value)}
              placeholder="5000"
              className="w-full pl-10 pr-4 py-3 border-2 border-slate-200 rounded-lg focus:border-indigo-600 focus:outline-none"
            />
          </div>
          <p className="text-xs text-slate-600 mt-2">
            Taxable as income. Deductible up to limit below.
          </p>
        </div>

        {/* FD Interest */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Fixed Deposit Interest (Annual)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-3 text-lg text-slate-600">₹</span>
            <input
              type="number"
              value={state.fdInterestAnnual || ''}
              onChange={(e) => updateField('fdInterestAnnual', e.target.value)}
              placeholder="8000"
              className="w-full pl-10 pr-4 py-3 border-2 border-slate-200 rounded-lg focus:border-indigo-600 focus:outline-none"
            />
          </div>
          <p className="text-xs text-slate-600 mt-2">
            {isBelow60 ? 'Deductible with 80TTA (max ₹10K).' : isSenior ? 'Deductible with 80TTB (max ₹50K).' : 'Add interest income amounts above.'}
          </p>
        </div>

        {/* Interest Deduction Summary */}
        {totalInterest > 0 && (
          <div className="bg-indigo-50 border-2 border-indigo-200 rounded-lg p-3 mt-4">
            <p className="text-xs text-indigo-700 font-medium mb-1">
              {isBelow60 ? '80TTA' : isSenior ? '80TTB' : ''} Deduction
            </p>
            <p className="text-xl font-bold text-indigo-600">₹{interestDeductible.toLocaleString('en-IN')}</p>
            <p className="text-xs text-indigo-700 mt-1">
              Total interest: ₹{totalInterest.toLocaleString('en-IN')} | Deductible: ₹{interestDeductible.toLocaleString('en-IN')} | Limit: ₹{interestLimit.toLocaleString('en-IN')}
            </p>
            {totalInterest > interestLimit && (
              <p className="text-xs text-amber-600 mt-2">
                ⚠️ Excess ₹{(totalInterest - interestLimit).toLocaleString('en-IN')} is taxable income, not deductible.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Professional Tax Section */}
      <div className="space-y-4 bg-slate-50 p-6 rounded-lg border border-slate-200">
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="hasProfessionalTax"
            checked={state.hasProfessionalTax || false}
            onChange={(e) => updateField('hasProfessionalTax', e.target.checked)}
            className="w-5 h-5 border-2 border-slate-300 rounded cursor-pointer accent-indigo-600"
          />
          <label htmlFor="hasProfessionalTax" className="text-lg font-semibold text-slate-900 cursor-pointer">
            Do you pay professional tax?
          </label>
        </div>

        {state.hasProfessionalTax && (
          <div className="ml-8">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Annual Professional Tax
              <span className="ml-2 text-xs font-normal text-slate-600">Max: ₹2,500</span>
            </label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-lg text-slate-600">₹</span>
              <input
                type="number"
                value={state.professionalTaxAnnual || ''}
                onChange={(e) => updateField('professionalTaxAnnual', e.target.value)}
                placeholder="2000"
                className="w-full pl-10 pr-4 py-3 border-2 border-slate-200 rounded-lg focus:border-indigo-600 focus:outline-none"
              />
            </div>
            <p className="text-xs text-slate-600 mt-2">
              Varies by state. Fully deductible up to ₹2,500.
            </p>
          </div>
        )}
      </div>

      {/* Summary Box */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-lg p-4">
        <p className="text-sm font-semibold text-slate-900 mb-3">Your Deductions Summary (Step 7)</p>
        <div className="space-y-2 text-sm">
          {(state.employerNPSMonthly || state.selfNPSAnnual) && (
            <p className="text-slate-700">
              NPS: ₹{((parseFloat(state.employerNPSMonthly) || 0) * 12 + (parseFloat(state.selfNPSAnnual) || 0)).toLocaleString('en-IN')}
            </p>
          )}
          {interestDeductible > 0 && (
            <p className="text-slate-700">
              Interest ({isBelow60 ? '80TTA' : isSenior ? '80TTB' : ''}): ₹{interestDeductible.toLocaleString('en-IN')}
            </p>
          )}
          {state.hasProfessionalTax && (
            <p className="text-slate-700">
              Professional Tax: ₹{Math.min(parseFloat(state.professionalTaxAnnual) || 0, 2500).toLocaleString('en-IN')}
            </p>
          )}
          <p className="text-xs text-slate-600 mt-2">
            ✓ You've completed all 7 steps! Click Next to review your results.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="border-t border-slate-200 pt-6 space-y-4">
        <details className="group">
          <summary className="font-semibold text-slate-900 cursor-pointer hover:text-indigo-600">
            What's the difference between NPS deduction sections?
          </summary>
          <p className="mt-3 text-slate-600 text-sm leading-relaxed">
            80CCD(2): Employer contribution (14% of salary max). 80CCD(1B): Your own NPS (extra ₹50K on top of ₹1.5L 80C limit). Tier I NPS can be locked for retirement.
          </p>
        </details>
        <details className="group">
          <summary className="font-semibold text-slate-900 cursor-pointer hover:text-indigo-600">
            Is all interest income deductible?
          </summary>
          <p className="mt-3 text-slate-600 text-sm leading-relaxed">
            No. Only savings account interest (80TTA, ≤₹10K) and bank interest for 60+ (80TTB, ≤₹50K) are deductible. Interest from corporate bonds, fixed income funds, etc., is not deductible.
          </p>
        </details>
        <details className="group">
          <summary className="font-semibold text-slate-900 cursor-pointer hover:text-indigo-600">
            What states have professional tax?
          </summary>
          <p className="mt-3 text-slate-600 text-sm leading-relaxed">
            States like Maharashtra, Punjab, West Bengal, Himachal Pradesh levy it. Most states don't. Check your salary slip for PT deduction. Max deductible is ₹2,500.
          </p>
        </details>
      </div>
    </div>
  );
}
