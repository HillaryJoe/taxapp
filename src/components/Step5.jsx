import { useContext, useMemo } from 'react';
import { CalculatorContext } from '../context/CalculatorContext';
import { Info } from 'lucide-react';

export default function Step5() {
  const { state, updateField } = useContext(CalculatorContext);

  // Age determines limits
  const age = state.age;
  const isSenior = age === '60to79' || age === '80plus';
  const selfLimit = isSenior ? 50000 : 25000;
  const parentsLimit = isSenior ? 100000 : 25000; // Both parents combined for 60+

  // Calculate current totals
  const selfInsurance = parseFloat(state.selfInsurancePremium) || 0;
  const parentsInsurance = parseFloat(state.parentsInsurancePremium) || 0;

  const selfExceeds = state.hasSelfHealthInsurance && selfInsurance > selfLimit;
  const parentsExceeds = state.hasParentsInsurance && parentsInsurance > parentsLimit;

  // Total deduction
  const total80D = useMemo(() => {
    let sum = 0;
    if (state.hasSelfHealthInsurance) {
      sum += Math.min(selfInsurance, selfLimit);
    }
    if (state.hasParentsInsurance) {
      sum += Math.min(parentsInsurance, parentsLimit);
    }
    return sum;
  }, [state, selfInsurance, selfLimit, parentsInsurance, parentsLimit]);

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold text-slate-900 mb-2">Section 80D: Health Insurance</h3>
        <p className="text-slate-600">
          Medical insurance premiums reduce your taxable income. Limits vary by age.
        </p>
      </div>

      {/* Self Insurance */}
      <div className="space-y-4 bg-slate-50 p-6 rounded-lg border border-slate-200">
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="hasSelfHealthInsurance"
            checked={state.hasSelfHealthInsurance || false}
            onChange={(e) => updateField('hasSelfHealthInsurance', e.target.checked)}
            className="w-5 h-5 border-2 border-slate-300 rounded cursor-pointer accent-indigo-600"
          />
          <label htmlFor="hasSelfHealthInsurance" className="text-lg font-semibold text-slate-900 cursor-pointer">
            Do you have personal health insurance?
          </label>
        </div>

        {state.hasSelfHealthInsurance && (
          <div className="ml-8 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Annual Premium (Self)
                <span className="ml-2 text-xs font-normal text-slate-600">
                  Limit: ₹{selfLimit.toLocaleString('en-IN')} ({isSenior ? 'Senior (60+)' : 'Below 60'})
                </span>
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-lg text-slate-600">₹</span>
                <input
                  type="number"
                  value={state.selfInsurancePremium || ''}
                  onChange={(e) => updateField('selfInsurancePremium', e.target.value)}
                  placeholder="18000"
                  className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                    selfExceeds
                      ? 'border-amber-500 bg-amber-50 focus:border-amber-600'
                      : 'border-slate-200 focus:border-indigo-600'
                  }`}
                />
              </div>
              {selfExceeds && (
                <p className="mt-2 text-sm text-amber-600">
                  ⚠️ Excess ₹{(selfInsurance - selfLimit).toLocaleString('en-IN')} will not be deductible
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Parents Insurance */}
      <div className="space-y-4 bg-slate-50 p-6 rounded-lg border border-slate-200">
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="hasParentsInsurance"
            checked={state.hasParentsInsurance || false}
            onChange={(e) => updateField('hasParentsInsurance', e.target.checked)}
            className="w-5 h-5 border-2 border-slate-300 rounded cursor-pointer accent-indigo-600"
          />
          <label htmlFor="hasParentsInsurance" className="text-lg font-semibold text-slate-900 cursor-pointer">
            Do you pay for parents' health insurance?
          </label>
        </div>

        {state.hasParentsInsurance && (
          <div className="ml-8 space-y-4">
            <div className="flex items-center gap-3 mb-3">
              <input
                type="checkbox"
                id="parentsAreSenior"
                checked={state.parentsAreSenior || false}
                onChange={(e) => updateField('parentsAreSenior', e.target.checked)}
                className="w-4 h-4 border-2 border-slate-300 rounded cursor-pointer accent-indigo-600"
              />
              <label htmlFor="parentsAreSenior" className="text-sm font-medium text-slate-700 cursor-pointer">
                Are your parents 60 or above?
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Annual Premium (Both Parents Combined)
                <span className="ml-2 text-xs font-normal text-slate-600">
                  Limit: ₹{parentsLimit.toLocaleString('en-IN')} {state.parentsAreSenior && '(Higher for senior parents)'}
                </span>
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-lg text-slate-600">₹</span>
                <input
                  type="number"
                  value={state.parentsInsurancePremium || ''}
                  onChange={(e) => updateField('parentsInsurancePremium', e.target.value)}
                  placeholder="42000"
                  className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                    parentsExceeds
                      ? 'border-amber-500 bg-amber-50 focus:border-amber-600'
                      : 'border-slate-200 focus:border-indigo-600'
                  }`}
                />
              </div>
              {parentsExceeds && (
                <p className="mt-2 text-sm text-amber-600">
                  ⚠️ Excess ₹{(parentsInsurance - parentsLimit).toLocaleString('en-IN')} will not be deductible
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Total Deduction Summary */}
      {(state.hasSelfHealthInsurance || state.hasParentsInsurance) && (
        <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
          <p className="text-sm text-green-700 font-medium mb-2">80D Total Deduction (Annual)</p>
          <p className="text-3xl font-bold text-green-600">₹{total80D.toLocaleString('en-IN')}</p>
          <div className="text-xs text-green-700 mt-2 space-y-1">
            {state.hasSelfHealthInsurance && (
              <p>Self: ₹{Math.min(selfInsurance, selfLimit).toLocaleString('en-IN')}</p>
            )}
            {state.hasParentsInsurance && (
              <p>Parents: ₹{Math.min(parentsInsurance, parentsLimit).toLocaleString('en-IN')}</p>
            )}
          </div>
        </div>
      )}

      {/* Age-Based Note */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex gap-3">
        <Info size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="font-medium text-blue-900">Age-Based Limits</p>
          <p className="text-blue-800 text-xs mt-1">
            You're {age === 'below60' ? 'below 60' : age === '60to79' ? '60-79 (Senior)' : '80+ (Super Senior)'}. 
            Self insurance limit: ₹{selfLimit.toLocaleString('en-IN')}, Parents limit: ₹{parentsLimit.toLocaleString('en-IN')}.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="border-t border-slate-200 pt-6 space-y-4">
        <details className="group">
          <summary className="font-semibold text-slate-900 cursor-pointer hover:text-indigo-600">
            Do term insurance premiums qualify under 80D?
          </summary>
          <p className="mt-3 text-slate-600 text-sm leading-relaxed">
            No. Only health/medical insurance premiums qualify. Term insurance is covered under Section 80C (if applicable), not 80D.
          </p>
        </details>
        <details className="group">
          <summary className="font-semibold text-slate-900 cursor-pointer hover:text-indigo-600">
            What's the higher limit for senior citizens?
          </summary>
          <p className="mt-3 text-slate-600 text-sm leading-relaxed">
            If you're 60+, your self-insurance limit is ₹50,000. Parents 60+ can claim ₹100,000 combined. The government encourages health coverage for seniors.
          </p>
        </details>
      </div>
    </div>
  );
}
