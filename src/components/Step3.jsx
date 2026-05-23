import { useContext, useState, useMemo } from 'react';
import { CalculatorContext } from '../context/CalculatorContext';
import { AlertCircle, Info } from 'lucide-react';

export default function Step3() {
  const { state, updateField } = useContext(CalculatorContext);
  const [errors, setErrors] = useState({});

  const basicSalary = parseFloat(state.monthlyBasicSalary) || 0;
  const hraReceived = parseFloat(state.monthlyHRAReceived) || 0;
  const rent = parseFloat(state.monthlyRent) || 0;

  // Get city type from Step 1
  const cityType = state.city?.split('|')[0]; // 'metro' or 'nonmetro'
  const cityName = state.city?.split('|')[1] || '';
  const hraPercentage = cityType === 'metro' ? 50 : 40;

  // Calculate HRA exemption (Indian Tax Law)
  const hraExemption = useMemo(() => {
    if (!state.hasHRA || !basicSalary) return 0;
    
    const hraPercent = (hraPercentage / 100) * basicSalary;
    const rentLessBasic = Math.max(0, rent - (0.1 * basicSalary));
    
    return Math.min(hraReceived, hraPercent, rentLessBasic);
  }, [state.hasHRA, basicSalary, hraPercentage, hraReceived, rent]);

  const handleBasicChange = (value) => {
    updateField('monthlyBasicSalary', value);
    const newErrors = { ...errors };
    delete newErrors.monthlyBasicSalary;
    setErrors(newErrors);
  };

  const handleHRAReceivedChange = (value) => {
    updateField('monthlyHRAReceived', value);
    const newErrors = { ...errors };
    delete newErrors.monthlyHRAReceived;
    setErrors(newErrors);
  };

  const handleRentChange = (value) => {
    updateField('monthlyRent', value);
    const newErrors = { ...errors };
    delete newErrors.monthlyRent;
    setErrors(newErrors);
  };

  const handleHRAToggle = (value) => {
    updateField('hasHRA', value);
    if (!value) {
      updateField('monthlyHRAReceived', 0);
      updateField('monthlyBasicSalary', 0);
    }
  };

  const handleRentingToggle = (value) => {
    updateField('isRenting', value);
    if (!value) {
      updateField('monthlyRent', 0);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold text-slate-900 mb-2">House Rent Allowance (HRA)</h3>
        <p className="text-slate-600">
          Only salaried employees with HRA are eligible. We'll calculate the tax-free portion based on law.
        </p>
      </div>

      {/* HRA Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="hasHRA"
            checked={state.hasHRA || false}
            onChange={(e) => handleHRAToggle(e.target.checked)}
            className="w-5 h-5 border-2 border-slate-300 rounded cursor-pointer accent-indigo-600"
          />
          <label htmlFor="hasHRA" className="text-lg font-semibold text-slate-900 cursor-pointer">
            Do you receive HRA?
          </label>
        </div>

        {state.hasHRA && (
          <div className="ml-8 space-y-6 bg-slate-50 p-4 rounded-lg">
            {/* City Note */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex gap-3">
              <Info size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-blue-900">
                  {cityType === 'metro' ? '🏙️ Metro City' : '🏘️ Non-Metro City'}
                </p>
                <p className="text-blue-800 text-xs mt-1">
                  {cityName}: {hraPercentage}% of basic salary is tax-exempt
                </p>
              </div>
            </div>

            {/* Basic Salary */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Monthly Basic Salary
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-lg text-slate-600">₹</span>
                <input
                  type="number"
                  value={state.monthlyBasicSalary || ''}
                  onChange={(e) => handleBasicChange(e.target.value)}
                  placeholder="45000"
                  className="w-full pl-10 pr-4 py-3 border-2 border-slate-200 rounded-lg focus:border-indigo-600 focus:outline-none"
                />
              </div>
              <p className="text-xs text-slate-600 mt-2">
                The fixed portion of your salary (excludes HRA, performance bonus, etc.)
              </p>
            </div>

            {/* HRA Received */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Monthly HRA Received
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-lg text-slate-600">₹</span>
                <input
                  type="number"
                  value={state.monthlyHRAReceived || ''}
                  onChange={(e) => handleHRAReceivedChange(e.target.value)}
                  placeholder="20000"
                  className="w-full pl-10 pr-4 py-3 border-2 border-slate-200 rounded-lg focus:border-indigo-600 focus:outline-none"
                />
              </div>
              <p className="text-xs text-slate-600 mt-2">
                The actual HRA amount paid by your employer each month
              </p>
            </div>

            {/* Are you Renting? */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-slate-700">Are you paying rent?</label>
              <div className="flex gap-4">
                {[
                  { value: true, label: '✓ Yes, I pay rent' },
                  { value: false, label: '✗ No, I own/live rent-free' },
                ].map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => handleRentingToggle(opt.value)}
                    className={`flex-1 px-4 py-3 rounded-lg border-2 font-medium transition-all ${
                      state.isRenting === opt.value
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Monthly Rent (conditional) */}
            {state.isRenting && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Monthly Rent Paid
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-lg text-slate-600">₹</span>
                  <input
                    type="number"
                    value={state.monthlyRent || ''}
                    onChange={(e) => handleRentChange(e.target.value)}
                    placeholder="18000"
                    className="w-full pl-10 pr-4 py-3 border-2 border-slate-200 rounded-lg focus:border-indigo-600 focus:outline-none"
                  />
                </div>
                <p className="text-xs text-slate-600 mt-2">
                  Rent for your residential property
                </p>
              </div>
            )}

            {/* HRA Exemption Display */}
            {state.monthlyBasicSalary && state.monthlyHRAReceived && state.isRenting !== null && (
              <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4 space-y-2">
                <p className="text-sm text-green-700 font-medium">HRA Tax Exemption (Monthly)</p>
                <p className="text-2xl font-bold text-green-600">
                  ₹{hraExemption.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </p>
                <p className="text-xs text-green-700 space-y-1">
                  <span className="block">
                    Lowest of: (1) HRA received ₹{hraReceived.toLocaleString('en-IN')}
                  </span>
                  <span className="block">
                    (2) {hraPercentage}% of basic ₹{(basicSalary * hraPercentage / 100).toLocaleString('en-IN')}
                  </span>
                  {state.isRenting && (
                    <span className="block">
                      (3) Rent minus 10% basic ₹{Math.max(0, rent - basicSalary * 0.1).toLocaleString('en-IN')}
                    </span>
                  )}
                </p>
              </div>
            )}
          </div>
        )}

        {/* No HRA - 80GG Note */}
        {state.hasHRA === false && state.isRenting && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 flex gap-3">
            <AlertCircle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-amber-900">80GG Deduction Available</p>
              <p className="text-amber-800 text-xs mt-1">
                Since you're paying rent but don't receive HRA, you may be eligible for ₹5,000/month deduction under section 80GG (next steps).
              </p>
            </div>
          </div>
        )}
      </div>

      {/* FAQ */}
      <div className="border-t border-slate-200 pt-6 space-y-4">
        <details className="group">
          <summary className="font-semibold text-slate-900 cursor-pointer hover:text-indigo-600">
            How is HRA exemption calculated?
          </summary>
          <p className="mt-3 text-slate-600 text-sm leading-relaxed">
            The tax-free portion of HRA is the <strong>minimum</strong> of three amounts: (1) HRA actually received, (2) {hraPercentage}% of your basic salary, and (3) Rent minus 10% of basic salary. This is set by Indian tax law.
          </p>
        </details>
        <details className="group">
          <summary className="font-semibold text-slate-900 cursor-pointer hover:text-indigo-600">
            What if my HRA is higher than the exemption?
          </summary>
          <p className="mt-3 text-slate-600 text-sm leading-relaxed">
            The excess HRA (amount over the exemption) is added to your taxable income. Only the calculated exemption reduces your tax.
          </p>
        </details>
        <details className="group">
          <summary className="font-semibold text-slate-900 cursor-pointer hover:text-indigo-600">
            What about 80GG if I don't receive HRA?
          </summary>
          <p className="mt-3 text-slate-600 text-sm leading-relaxed">
            If you pay rent but don't receive HRA, you can claim up to ₹5,000/month deduction under section 80GG (we'll add this in a future step). This is similar to HRA but for non-HRA earners.
          </p>
        </details>
      </div>
    </div>
  );
}
