import { useContext, useState, useMemo } from 'react';
import { CalculatorContext } from '../context/CalculatorContext';
import { AlertCircle, CheckCircle } from 'lucide-react';

export default function Step2() {
  const { state, updateField } = useContext(CalculatorContext);
  const [errors, setErrors] = useState({});

  const MIN_INHAND = 5000;
  const MAX_INHAND = 2500000;
  const MAX_PF = 15000;
  const MAX_TDS = 500000;

  // Calculate gross salary annually
  const grossSalaryAnnual = useMemo(() => {
    const inhand = parseFloat(state.monthlyInhand) || 0;
    const pf = parseFloat(state.monthlyPF) || 0;
    const tds = parseFloat(state.monthlyTDS) || 0;
    return (inhand + pf + tds) * 12;
  }, [state.monthlyInhand, state.monthlyPF, state.monthlyTDS]);

  const handleInhandChange = (value) => {
    const num = parseFloat(value) || 0;
    updateField('monthlyInhand', value);
    
    // Validate
    const newErrors = { ...errors };
    if (value && (num < MIN_INHAND || num > MAX_INHAND)) {
      newErrors.monthlyInhand = `In-hand salary must be ₹${MIN_INHAND.toLocaleString('en-IN')} to ₹${MAX_INHAND.toLocaleString('en-IN')}`;
    } else {
      delete newErrors.monthlyInhand;
    }
    setErrors(newErrors);
  };

  const handlePFChange = (value) => {
    const num = parseFloat(value) || 0;
    updateField('monthlyPF', value);
    
    const newErrors = { ...errors };
    if (value && num > MAX_PF) {
      newErrors.monthlyPF = `PF cannot exceed ₹${MAX_PF.toLocaleString('en-IN')}`;
    } else {
      delete newErrors.monthlyPF;
    }
    setErrors(newErrors);
  };

  const handleTDSChange = (value) => {
    const num = parseFloat(value) || 0;
    updateField('monthlyTDS', value);
    
    const newErrors = { ...errors };
    if (value && num > MAX_TDS) {
      newErrors.monthlyTDS = `TDS cannot exceed ₹${MAX_TDS.toLocaleString('en-IN')}`;
    } else {
      delete newErrors.monthlyTDS;
    }
    setErrors(newErrors);
  };

  const handlePFToggle = (value) => {
    updateField('hasPF', value);
    if (!value) {
      updateField('monthlyPF', 0);
    }
  };

  const handleTDSToggle = (value) => {
    updateField('hasTDS', value);
    if (!value) {
      updateField('monthlyTDS', 0);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold text-slate-900 mb-2">Your Salary Details</h3>
        <p className="text-slate-600">Let's break down your monthly compensation.</p>
      </div>

      {/* Monthly In-Hand */}
      <div>
        <label className="block text-lg font-semibold text-slate-900 mb-2">
          Monthly Take-Home (In-Hand)
        </label>
        <p className="text-sm text-slate-600 mb-3">
          This is the amount you actually receive in your bank account each month after all deductions.
        </p>
        <div className="relative">
          <span className="absolute left-4 top-3 text-xl text-slate-600">₹</span>
          <input
            type="number"
            value={state.monthlyInhand || ''}
            onChange={(e) => handleInhandChange(e.target.value)}
            placeholder="85000"
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
              errors.monthlyInhand
                ? 'border-red-500 bg-red-50 focus:border-red-600'
                : 'border-slate-200 focus:border-indigo-600'
            }`}
          />
        </div>
        {errors.monthlyInhand && (
          <p className="mt-2 text-sm text-red-600 flex items-center gap-2">
            <AlertCircle size={16} />
            {errors.monthlyInhand}
          </p>
        )}
      </div>

      {/* PF Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="hasPF"
            checked={state.hasPF || false}
            onChange={(e) => handlePFToggle(e.target.checked)}
            className="w-5 h-5 border-2 border-slate-300 rounded cursor-pointer accent-indigo-600"
          />
          <label htmlFor="hasPF" className="text-lg font-semibold text-slate-900 cursor-pointer">
            Do you contribute to EPF/PF?
          </label>
        </div>
        {state.hasPF && (
          <div className="ml-8 space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Monthly PF Contribution
            </label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-lg text-slate-600">₹</span>
              <input
                type="number"
                value={state.monthlyPF || ''}
                onChange={(e) => handlePFChange(e.target.value)}
                placeholder="2400"
                className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                  errors.monthlyPF
                    ? 'border-red-500 bg-red-50 focus:border-red-600'
                    : 'border-slate-200 focus:border-indigo-600'
                }`}
              />
            </div>
            {errors.monthlyPF && (
              <p className="text-sm text-red-600 flex items-center gap-2">
                <AlertCircle size={16} />
                {errors.monthlyPF}
              </p>
            )}
            <p className="text-xs text-slate-600">
              Typically 12% of basic salary. Maximum ₹15,000/month.
            </p>
          </div>
        )}
      </div>

      {/* TDS Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="hasTDS"
            checked={state.hasTDS || false}
            onChange={(e) => handleTDSToggle(e.target.checked)}
            className="w-5 h-5 border-2 border-slate-300 rounded cursor-pointer accent-indigo-600"
          />
          <label htmlFor="hasTDS" className="text-lg font-semibold text-slate-900 cursor-pointer">
            Is TDS deducted on your salary?
          </label>
        </div>
        {state.hasTDS && (
          <div className="ml-8 space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Monthly TDS Deduction
            </label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-lg text-slate-600">₹</span>
              <input
                type="number"
                value={state.monthlyTDS || ''}
                onChange={(e) => handleTDSChange(e.target.value)}
                placeholder="8000"
                className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                  errors.monthlyTDS
                    ? 'border-red-500 bg-red-50 focus:border-red-600'
                    : 'border-slate-200 focus:border-indigo-600'
                }`}
              />
            </div>
            {errors.monthlyTDS && (
              <p className="text-sm text-red-600 flex items-center gap-2">
                <AlertCircle size={16} />
                {errors.monthlyTDS}
              </p>
            )}
            <p className="text-xs text-slate-600">
              Tax deducted at source from your salary.
            </p>
          </div>
        )}
      </div>

      {/* Gross Salary Display */}
      {state.monthlyInhand && (
        <div className="bg-indigo-50 border-2 border-indigo-200 rounded-lg p-4">
          <p className="text-sm text-indigo-600 mb-1">Annual Gross Salary (Calculated)</p>
          <p className="text-3xl font-bold text-indigo-700">
            ₹{grossSalaryAnnual.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </p>
          <p className="text-xs text-indigo-600 mt-2">
            This is {state.monthlyInhand} + {state.monthlyPF || 0} + {state.monthlyTDS || 0} multiplied by 12 months
          </p>
        </div>
      )}

      {/* FAQ */}
      <div className="border-t border-slate-200 pt-6 space-y-4">
        <details className="group">
          <summary className="font-semibold text-slate-900 cursor-pointer hover:text-indigo-600">
            What's the difference between In-Hand and Gross Salary?
          </summary>
          <p className="mt-3 text-slate-600 text-sm leading-relaxed">
            <strong>In-Hand</strong> is what you actually receive each month after your company deducts PF, TDS, and other deductions. <strong>Gross Salary</strong> is the total compensation before deductions. We calculate gross by adding back PF and TDS, which is what the tax department uses.
          </p>
        </details>
        <details className="group">
          <summary className="font-semibold text-slate-900 cursor-pointer hover:text-indigo-600">
            Why does PF matter for taxes?
          </summary>
          <p className="mt-3 text-slate-600 text-sm leading-relaxed">
            PF (Employee Provident Fund) contributions are deducted from your salary but are <strong>not</strong> taxable income. By telling us your PF, we can calculate your true gross salary accurately, which affects your tax slabs and deductions.
          </p>
        </details>
        <details className="group">
          <summary className="font-semibold text-slate-900 cursor-pointer hover:text-indigo-600">
            What if I don't have TDS deductions?
          </summary>
          <p className="mt-3 text-slate-600 text-sm leading-relaxed">
            Simply leave the TDS checkbox unchecked. TDS is tax your employer deducts upfront and deposits on your behalf. If you have no TDS, you may owe tax at year-end (which is why filing ITR matters).
          </p>
        </details>
      </div>
    </div>
  );
}
