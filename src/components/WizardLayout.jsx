import { useContext, useMemo } from 'react';
import { motion } from 'framer-motion';
import { CalculatorContext } from '../context/CalculatorContext';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { calculateCompleteTax } from '../utils/taxCalculations';
import LivePreviewPanel from './LivePreviewPanel';

export default function WizardLayout({ children, stepNumber, totalSteps, onNext, onBack, canProceed = true }) {
  const { state } = useContext(CalculatorContext);
  const completionPercentage = Math.round((state.completedSteps.length / totalSteps) * 100);

  // Calculate taxes for mobile preview
  const calculations = useMemo(() => {
    return calculateCompleteTax(state);
  }, [state]);

  const { oldRegimeTotalTax, newRegimeTotalTax } = calculations;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="min-h-screen bg-white"
    >
      {/* Header with progress */}
      <div className="sticky top-0 bg-white border-b border-slate-200 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-slate-900">Step {stepNumber} of {totalSteps}</h2>
            <span className="text-sm font-medium text-slate-600">{completionPercentage}%</span>
          </div>
          {/* Progress bar */}
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left side - Wizard (60%) */}
          <div className="lg:col-span-2">
            <div className="bg-slate-50 rounded-lg p-8 border border-slate-200 min-h-96">
              {children}
            </div>
          </div>

          {/* Right side - Live Preview Panel (40%) */}
          <div className="lg:col-span-1">
            <div className="sticky top-32">
              <LivePreviewPanel />
            </div>
          </div>
        </div>

        {/* Navigation buttons */}
        <div className="flex gap-4 justify-between mt-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-6 py-3 text-slate-700 hover:text-slate-900 font-medium transition-colors"
          >
            <ArrowLeft size={20} />
            Back
          </button>
          <button
            onClick={onNext}
            disabled={!canProceed}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
              canProceed
                ? 'bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            {stepNumber === totalSteps ? 'See My Results' : 'Next'}
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
