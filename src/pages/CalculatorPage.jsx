import { useContext, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalculatorContext } from '../context/CalculatorContext';
import WizardLayout from '../components/WizardLayout';
import Step1 from '../components/Step1';
import Step2 from '../components/Step2';
import Step3 from '../components/Step3';
import Step4 from '../components/Step4';
import Step5 from '../components/Step5';
import Step6 from '../components/Step6';
import Step7 from '../components/Step7';

const TOTAL_STEPS = 7;

const stepComponents = {
  1: Step1,
  2: Step2,
  3: Step3,
  4: Step4,
  5: Step5,
  6: Step6,
  7: Step7,
};

export default function CalculatorPage() {
  const navigate = useNavigate();
  const { state, updateStep } = useContext(CalculatorContext);

  const currentStep = state.currentStep;
  const StepComponent = stepComponents[currentStep];

  const handleNext = () => {
    if (currentStep === TOTAL_STEPS) {
      navigate('/results');
    } else {
      updateStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      updateStep(currentStep - 1);
    } else {
      navigate('/');
    }
  };

  // Step-by-step validation
  const canProceed = useMemo(() => {
    switch (currentStep) {
      case 1:
        // Step 1: Both age and city required
        return state.age && state.city;
      case 2:
        // Step 2: In-hand salary required, must be ₹5K-₹25L
        const inhand = parseFloat(state.monthlyInhand) || 0;
        if (!state.monthlyInhand || inhand < 5000 || inhand > 2500000) return false;
        // If PF selected, must have value
        if (state.hasPF && !state.monthlyPF) return false;
        // If TDS selected, must have value
        if (state.hasTDS && !state.monthlyTDS) return false;
        return true;
      case 3:
        // Step 3: If HRA selected, basic salary and HRA received required
        if (state.hasHRA) {
          if (!state.monthlyBasicSalary || !state.monthlyHRAReceived) return false;
          if (state.isRenting === null) return false;
          if (state.isRenting && !state.monthlyRent) return false;
        }
        return true;
      case 4:
        // Step 4: 80C - optional, always allow proceed
        return true;
      case 5:
        // Step 5: 80D - optional, always allow proceed
        return true;
      case 6:
        // Step 6: Home Loan - if selected, property type required
        if (state.hasHomeLoan) {
          if (!state.homePropertyType) return false;
          if (!state.homeLoanInterestAnnual) return false;
        }
        return true;
      case 7:
        // Step 7: NPS/Interest/PT - all optional, always allow proceed
        return true;
      default:
        return true;
    }
  }, [currentStep, state]);

  return (
    <WizardLayout
      stepNumber={currentStep}
      totalSteps={TOTAL_STEPS}
      onNext={handleNext}
      onBack={handleBack}
      canProceed={canProceed}
    >
      {StepComponent ? <StepComponent /> : (
        <div className="text-center py-12">
          <p className="text-slate-600">Step {currentStep} coming soon...</p>
        </div>
      )}
    </WizardLayout>
  );
}
