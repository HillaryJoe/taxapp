import { useContext, useMemo } from 'react';
import { CalculatorContext } from '../context/CalculatorContext';
import { AlertCircle, Info } from 'lucide-react';

export default function Step6() {
  const { state, updateField } = useContext(CalculatorContext);

  const homeLoanInterest = parseFloat(state.homeLoanInterestAnnual) || 0;
  const rentalIncome = parseFloat(state.rentalIncomeAnnual) || 0;

  // Deduction limits
  const interestLimit = state.homePropertyType === 'selfoccupied' ? 200000 : null; // No limit for let-out
  const interestDeductible = state.homePropertyType === 'selfoccupied' 
    ? Math.min(homeLoanInterest, interestLimit)
    : homeLoanInterest;

  const interestExceeds = state.homePropertyType === 'selfoccupied' && homeLoanInterest > interestLimit;

  // Section 24 allows 30% of net rental income as deduction for let-out properties
  const netRentalDeduction = useMemo(() => {
    if (state.homePropertyType === 'letout' && rentalIncome > 0) {
      return rentalIncome * 0.3; // 30% deduction
    }
    return 0;
  }, [state.homePropertyType, rentalIncome]);

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold text-slate-900 mb-2">Home Loan & House Property</h3>
        <p className="text-slate-600">
          Interest on home loans has high deduction limits. Rental income has specific rules.
        </p>
      </div>

      {/* Home Loan Section */}
      <div className="space-y-4 bg-slate-50 p-6 rounded-lg border border-slate-200">
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="hasHomeLoan"
            checked={state.hasHomeLoan || false}
            onChange={(e) => updateField('hasHomeLoan', e.target.checked)}
            className="w-5 h-5 border-2 border-slate-300 rounded cursor-pointer accent-indigo-600"
          />
          <label htmlFor="hasHomeLoan" className="text-lg font-semibold text-slate-900 cursor-pointer">
            Do you have an active home loan?
          </label>
        </div>

        {state.hasHomeLoan && (
          <div className="ml-8 space-y-6">
            {/* Property Type */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-3">
                Property Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'selfoccupied', label: 'Self-Occupied', desc: 'You live in it' },
                  { value: 'letout', label: 'Let-Out', desc: 'You rent it out' },
                ].map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => updateField('homePropertyType', opt.value)}
                    className={`p-3 rounded-lg border-2 text-left transition-all ${
                      state.homePropertyType === opt.value
                        ? 'border-indigo-600 bg-indigo-50'
                        : 'border-slate-200 bg-white hover:border-indigo-300'
                    }`}
                  >
                    <p className="font-medium text-slate-900">{opt.label}</p>
                    <p className="text-xs text-slate-600">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Interest Input */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Annual Home Loan Interest
                {state.homePropertyType === 'selfoccupied' && (
                  <span className="ml-2 text-xs font-normal text-slate-600">Limit: ₹2,00,000</span>
                )}
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-lg text-slate-600">₹</span>
                <input
                  type="number"
                  value={state.homeLoanInterestAnnual || ''}
                  onChange={(e) => updateField('homeLoanInterestAnnual', e.target.value)}
                  placeholder="180000"
                  className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                    interestExceeds
                      ? 'border-amber-500 bg-amber-50 focus:border-amber-600'
                      : 'border-slate-200 focus:border-indigo-600'
                  }`}
                />
              </div>
              {interestExceeds && (
                <p className="mt-2 text-sm text-amber-600">
                  ⚠️ Self-occupied limit is ₹2,00,000. Excess ₹{(homeLoanInterest - interestLimit).toLocaleString('en-IN')} not deductible.
                </p>
              )}
              <p className="text-xs text-slate-600 mt-2">
                {state.homePropertyType === 'letout' ? 'No limit for let-out properties.' : 'Maximum ₹2,00,000 for self-occupied homes.'}
              </p>
            </div>

            {/* Rental Income (only if let-out) */}
            {state.homePropertyType === 'letout' && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Annual Rental Income (Gross)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-lg text-slate-600">₹</span>
                  <input
                    type="number"
                    value={state.rentalIncomeAnnual || ''}
                    onChange={(e) => updateField('rentalIncomeAnnual', e.target.value)}
                    placeholder="240000"
                    className="w-full pl-10 pr-4 py-3 border-2 border-slate-200 rounded-lg focus:border-indigo-600 focus:outline-none"
                  />
                </div>
                <p className="text-xs text-slate-600 mt-2">
                  Total annual rent received. This becomes income; interest is deductible.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Deduction Summary */}
      {state.hasHomeLoan && (
        <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4 space-y-3">
          <p className="text-sm text-green-700 font-medium">Section 24 Deduction Summary</p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-green-700">Home Loan Interest</span>
              <span className="font-semibold text-green-600">₹{interestDeductible.toLocaleString('en-IN')}</span>
            </div>
            {state.homePropertyType === 'letout' && rentalIncome > 0 && (
              <div className="flex justify-between">
                <span className="text-green-700">Rental Income @ 30%</span>
                <span className="font-semibold text-green-600">₹{netRentalDeduction.toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="border-t border-green-200 pt-2 flex justify-between">
              <span className="font-semibold text-green-900">Total Deduction</span>
              <span className="text-lg font-bold text-green-600">
                ₹{(interestDeductible + (state.homePropertyType === 'letout' ? netRentalDeduction : 0)).toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex gap-3">
        <Info size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="font-medium text-blue-900">Important Notes</p>
          <ul className="text-blue-800 text-xs mt-1 space-y-1">
            <li>• Self-occupied: Principal is 80C, Interest is 24(b) max ₹2L</li>
            <li>• Let-out: Interest is 100% deductible, 30% of rent also deductible</li>
            <li>• Rental income is taxable; deductions reduce that income</li>
          </ul>
        </div>
      </div>

      {/* FAQ */}
      <div className="border-t border-slate-200 pt-6 space-y-4">
        <details className="group">
          <summary className="font-semibold text-slate-900 cursor-pointer hover:text-indigo-600">
            Is home loan principal deductible?
          </summary>
          <p className="mt-3 text-slate-600 text-sm leading-relaxed">
            Yes, under Section 80C. Principal repayment is deductible (max ₹1,50,000 combined with other 80C items). Interest is separate under Section 24.
          </p>
        </details>
        <details className="group">
          <summary className="font-semibold text-slate-900 cursor-pointer hover:text-indigo-600">
            Why is let-out property treatment different?
          </summary>
          <p className="mt-3 text-slate-600 text-sm leading-relaxed">
            Rent is income you must report. You can deduct 30% of it as a standard deduction (for maintenance, repairs). Interest is fully deductible. This encourages rental housing.
          </p>
        </details>
        <details className="group">
          <summary className="font-semibold text-slate-900 cursor-pointer hover:text-indigo-600">
            What if I have multiple home loans?
          </summary>
          <p className="mt-3 text-slate-600 text-sm leading-relaxed">
            The ₹2,00,000 limit applies to all self-occupied home loans combined. If you have two loans, split the limit between them.
          </p>
        </details>
      </div>
    </div>
  );
}
