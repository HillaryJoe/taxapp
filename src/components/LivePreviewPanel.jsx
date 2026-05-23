import { useContext, useMemo } from 'react';
import { CalculatorContext } from '../context/CalculatorContext';
import { TrendingDown, AlertCircle } from 'lucide-react';
import { calculateCompleteTax } from '../utils/taxCalculations';

export default function LivePreviewPanel() {
  const { state } = useContext(CalculatorContext);

  // Calculate everything: deductions + tax
  const calculations = useMemo(() => {
    return calculateCompleteTax(state);
  }, [state]);

  const {
    grossSalary,
    hraExemption,
    total80C,
    total80D,
    homeLoanInterest,
    professionalTax,
    interestDeduction,
    npsDeduction,
    oldRegimeTaxable,
    newRegimeTaxable,
    oldRegimeTotalTax,
    newRegimeTotalTax,
    savings,
    savingsMonthly,
    winnerRegime,
  } = calculations;

  const dataComplete = state.monthlyInhand && state.age && state.city;
  const completionSteps = [state.age, state.city, state.monthlyInhand, state.hasPF || true, state.hasHRA || true].filter(Boolean).length;

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg p-5 text-white shadow-lg h-full flex flex-col">
      {/* Header */}
      <div className="mb-4">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Tax Calculation</h3>
        <p className="text-xs text-slate-500 mt-1">
          {dataComplete ? 'Based on your inputs' : 'Complete Steps 1-2 to calculate'}
        </p>
      </div>

      {/* Main Tax Comparison */}
      <div className="space-y-3 mb-4">
        <div>
          <p className="text-xs text-slate-400 mb-1">Old Regime</p>
          <p className="text-3xl font-bold text-blue-400">₹{oldRegimeTotalTax.toLocaleString('en-IN')}</p>
        </div>
        <div>
          <p className="text-xs text-slate-400 mb-1">New Regime</p>
          <p className="text-3xl font-bold text-green-400">₹{newRegimeTotalTax.toLocaleString('en-IN')}</p>
        </div>
      </div>
      {/* Savings Badge */}
      {dataComplete && savings !== 0 && (
        <div className={`rounded-lg p-3 mb-4 flex items-center gap-2 ${
          savings > 0 
            ? 'bg-green-900 bg-opacity-40 border border-green-700' 
            : 'bg-blue-900 bg-opacity-40 border border-blue-700'
        }`}>
          <TrendingDown size={16} className={savings > 0 ? 'text-green-400' : 'text-blue-400'} />
          <div className="text-xs">
            <p className={savings > 0 ? 'text-green-300' : 'text-blue-300'}>
              {savings > 0 ? 'Old Regime saves' : 'New Regime saves'} ₹{Math.abs(savings).toLocaleString('en-IN')}
            </p>
            <p className={savings > 0 ? 'text-green-400' : 'text-blue-400'}>
              {winnerRegime === 'old'
                ? '✓ Old Regime saves'
                : winnerRegime === 'new'
                ? '✓ New Regime saves'
                : 'Both regimes are equal'}
            </p>
          </div>
        </div>
      )}

      {/* Estimate Notice */}
      {!dataComplete && (
        <div className="bg-amber-900 bg-opacity-30 border border-amber-700 rounded-lg p-2 mb-4 flex gap-2">
          <AlertCircle size={14} className="text-amber-400 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-amber-300">Complete Step 1-2 to calculate taxes accurately.</p>
        </div>
      )}

      {/* Taxable Income Breakdown */}
      <div className="border-t border-slate-700 pt-3 mb-4 space-y-2 text-xs flex-1">
        <div className="space-y-1">
          <p className="text-slate-400 font-medium">Old Regime Taxable</p>
          <p className="text-slate-200 font-mono">₹{oldRegimeTaxable.toLocaleString('en-IN')}</p>
        </div>
        <div className="space-y-1">
          <p className="text-slate-400 font-medium">New Regime Taxable</p>
          <p className="text-slate-200 font-mono">₹{newRegimeTaxable.toLocaleString('en-IN')}</p>
        </div>
      </div>

      {/* Deduction Summary */}
      <div className="border-t border-slate-700 pt-3 text-xs space-y-1">
        <p className="text-slate-400 font-medium mb-2">Your Deductions</p>
        <div className="space-y-1 text-slate-300">
          {grossSalary > 0 && <p>Gross: ₹{grossSalary.toLocaleString('en-IN')}</p>}
          {hraExemption > 0 && <p className="text-blue-400">HRA: ₹{hraExemption.toLocaleString('en-IN')}</p>}
          {total80C > 0 && <p className="text-green-400">80C: ₹{total80C.toLocaleString('en-IN')}</p>}
          {total80D > 0 && <p className="text-green-400">80D: ₹{total80D.toLocaleString('en-IN')}</p>}
          {homeLoanInterest > 0 && <p className="text-yellow-400">Interest: ₹{homeLoanInterest.toLocaleString('en-IN')}</p>}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="border-t border-slate-700 pt-3 mt-3">
        <p className="text-xs text-slate-400 mb-2">Completion</p>
        <div className="w-full bg-slate-700 rounded-full h-2">
          <div
            className="bg-indigo-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(completionSteps / 5) * 100}%` }}
          />
        </div>
        <p className="text-xs text-slate-500 mt-1">{completionSteps}/5 sections</p>
      </div>
    </div>
  );
}

