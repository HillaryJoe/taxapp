import { useContext, useMemo, useState } from 'react';
import { CalculatorContext } from '../context/CalculatorContext';
import { AlertCircle, TrendingUp } from 'lucide-react';

export default function Step4() {
  const { state, updateField } = useContext(CalculatorContext);
  const [errors, setErrors] = useState({});

  const MAX_80C = 150000;

  const deductionItems = [
    { key: 'pf80C', label: 'Employee PF (Annual)', hint: 'Already calculated from Step 2 × 12', autoFill: true },
    { key: 'licPremium', label: 'LIC Premium', hint: 'Life insurance premiums' },
    { key: 'ppfContribution', label: 'PPF Contribution', hint: 'Public Provident Fund' },
    { key: 'elssInvestment', label: 'ELSS Investment', hint: 'Equity-Linked Saving Scheme' },
    { key: 'nscInvestment', label: 'NSC Investment', hint: 'National Savings Certificate' },
    { key: 'taxSavingFD', label: 'Tax-Saving FD', hint: '5-year fixed deposit (Section 80C)' },
    { key: 'homeLoanPrincipal', label: 'Home Loan Principal', hint: 'Principal repayment on home loan' },
    { key: 'tuitionFees', label: 'Tuition Fees', hint: 'Children\'s school/college fees' },
  ];

  // Auto-fill PF from Step 2
  const annualPF = useMemo(() => {
    return (parseFloat(state.monthlyPF) || 0) * 12;
  }, [state.monthlyPF]);

  // Calculate running total
  const total80C = useMemo(() => {
    let sum = 0;
    deductionItems.forEach(item => {
      if (item.autoFill && item.key === 'pf80C') {
        sum += annualPF;
      } else {
        sum += parseFloat(state[item.key]) || 0;
      }
    });
    return Math.min(sum, MAX_80C);
  }, [state, annualPF]);

  const totalBeforeCap = deductionItems.reduce((sum, item) => {
    if (item.autoFill && item.key === 'pf80C') {
      return sum + annualPF;
    }
    return sum + (parseFloat(state[item.key]) || 0);
  }, 0);

  const handleChange = (key, value) => {
    const num = parseFloat(value) || 0;
    updateField(key, value);

    // Simple validation: each item shouldn't exceed remaining limit
    const newErrors = { ...errors };
    if (value && num < 0) {
      newErrors[key] = 'Amount cannot be negative';
    } else {
      delete newErrors[key];
    }
    setErrors(newErrors);
  };

  const getProgressColor = () => {
    const percentage = (total80C / MAX_80C) * 100;
    if (percentage <= 50) return 'bg-green-500';
    if (percentage <= 80) return 'bg-yellow-500';
    return 'bg-orange-500';
  };

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold text-slate-900 mb-2">Section 80C Investments & Deductions</h3>
        <p className="text-slate-600">
          Maximum ₹1,50,000 per financial year. These reduce your taxable income directly.
        </p>
      </div>

      {/* Running Total */}
      <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 border-2 border-indigo-200 rounded-lg p-4">
        <div className="flex items-end justify-between mb-2">
          <span className="text-sm font-medium text-indigo-700">Total 80C Used</span>
          <span className="text-sm font-bold text-indigo-900">₹{total80C.toLocaleString('en-IN')}</span>
        </div>
        <div className="w-full bg-indigo-200 rounded-full h-3 mb-2">
          <div
            className={`${getProgressColor()} h-3 rounded-full transition-all duration-300`}
            style={{ width: `${Math.min((total80C / MAX_80C) * 100, 100)}%` }}
          />
        </div>
        <p className="text-xs text-indigo-700">
          {totalBeforeCap > MAX_80C ? (
            <>
              <span className="font-semibold">⚠️ Over limit!</span> {totalBeforeCap.toLocaleString('en-IN')} claimed, but only ₹{MAX_80C.toLocaleString('en-IN')} allowed. Excess ₹{(totalBeforeCap - MAX_80C).toLocaleString('en-IN')} not deductible.
            </>
          ) : (
            <>Remaining: ₹{(MAX_80C - total80C).toLocaleString('en-IN')}</>
          )}
        </p>
      </div>

      {/* Deduction Items */}
      <div className="space-y-6">
        {deductionItems.map(item => (
          <div key={item.key}>
            <label className="block text-sm font-medium text-slate-900 mb-2">
              {item.label}
              {item.autoFill && annualPF > 0 && (
                <span className="ml-2 text-xs font-normal text-indigo-600">
                  (Auto-filled: ₹{annualPF.toLocaleString('en-IN')})
                </span>
              )}
            </label>
            {item.autoFill && annualPF > 0 ? (
              <div className="px-4 py-3 border-2 border-slate-200 rounded-lg bg-slate-50 text-slate-700 font-medium">
                ₹{annualPF.toLocaleString('en-IN')} / year
              </div>
            ) : (
              <div className="relative">
                <span className="absolute left-4 top-3 text-lg text-slate-600">₹</span>
                <input
                  type="number"
                  value={state[item.key] || ''}
                  onChange={(e) => handleChange(item.key, e.target.value)}
                  placeholder="0"
                  className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                    errors[item.key]
                      ? 'border-red-500 bg-red-50 focus:border-red-600'
                      : 'border-slate-200 focus:border-indigo-600'
                  }`}
                />
              </div>
            )}
            <p className="text-xs text-slate-600 mt-2">{item.hint}</p>
            {errors[item.key] && (
              <p className="mt-1 text-sm text-red-600 flex items-center gap-2">
                <AlertCircle size={14} />
                {errors[item.key]}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="border-t border-slate-200 pt-6 space-y-4">
        <details className="group">
          <summary className="font-semibold text-slate-900 cursor-pointer hover:text-indigo-600">
            What items qualify under Section 80C?
          </summary>
          <p className="mt-3 text-slate-600 text-sm leading-relaxed">
            Life insurance (LIC), EPF/PPF, ELSS funds, NSC, tax-saving FDs, home loan principal repayment, and tuition fees for children are common items. The limit is ₹1,50,000 combined.
          </p>
        </details>
        <details className="group">
          <summary className="font-semibold text-slate-900 cursor-pointer hover:text-indigo-600">
            Can I deduct the entire home loan principal?
          </summary>
          <p className="mt-3 text-slate-600 text-sm leading-relaxed">
            Only the principal repayment counts under 80C. Interest is deductible separately under Section 24. Both are subject to limits.
          </p>
        </details>
        <details className="group">
          <summary className="font-semibold text-slate-900 cursor-pointer hover:text-indigo-600">
            What happens if I exceed ₹1,50,000?
          </summary>
          <p className="mt-3 text-slate-600 text-sm leading-relaxed">
            Only ₹1,50,000 is deductible. Any excess is forfeited—you cannot carry it forward to next year. Plan your investments accordingly.
          </p>
        </details>
      </div>
    </div>
  );
}
