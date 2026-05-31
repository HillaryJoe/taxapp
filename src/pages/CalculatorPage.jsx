import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useCalculator } from '../context/CalculatorContext'
import { TaxPreviewPanel } from '../components'
import Step1Profile from '../components/wizard/Step1Profile'
import Step2Salary from '../components/wizard/Step2Salary'
import Step3HRA from '../components/wizard/Step3HRA'
import Step4Investment80C from '../components/wizard/Step4Investment80C'
import Step5Insurance80D from '../components/wizard/Step5Insurance80D'
import Step6HomeLoan from '../components/wizard/Step6HomeLoan'
import Step7NPSOther from '../components/wizard/Step7NPSOther'

export default function CalculatorPage() {
  const navigate = useNavigate()
  const { state, dispatch } = useCalculator()

  const handleFieldChange = (fields) => {
    dispatch({ type: 'SET_FIELDS', fields })
  }

  const handleNextStep = () => {
    dispatch({ type: 'COMPLETE_STEP', step: state.currentStep })
    dispatch({ type: 'SET_STEP', step: state.currentStep + 1 })
  }

  const handleBackStep = () => {
    if (state.currentStep > 1) {
      dispatch({ type: 'SET_STEP', step: state.currentStep - 1 })
    }
  }

  const handleComplete = () => {
    dispatch({ type: 'COMPLETE_STEP', step: 7 })
    navigate('/results')
  }

  const renderCurrentStep = () => {
    switch (state.currentStep) {
      case 1:
        return (
          <Step1Profile
            state={state}
            onChange={handleFieldChange}
            onNext={handleNextStep}
          />
        )
      case 2:
        return (
          <Step2Salary
            state={state}
            onChange={handleFieldChange}
            onNext={handleNextStep}
            onBack={handleBackStep}
          />
        )
      case 3:
        return (
          <Step3HRA
            state={state}
            onChange={handleFieldChange}
            onNext={handleNextStep}
            onBack={handleBackStep}
          />
        )
      case 4:
        return (
          <Step4Investment80C
            state={state}
            onChange={handleFieldChange}
            onNext={handleNextStep}
            onBack={handleBackStep}
          />
        )
      case 5:
        return (
          <Step5Insurance80D
            state={state}
            onChange={handleFieldChange}
            onNext={handleNextStep}
            onBack={handleBackStep}
          />
        )
      case 6:
        return (
          <Step6HomeLoan
            state={state}
            onChange={handleFieldChange}
            onNext={handleNextStep}
            onBack={handleBackStep}
          />
        )
      case 7:
        return (
          <Step7NPSOther
            state={state}
            onChange={handleFieldChange}
            onBack={handleBackStep}
            onComplete={handleComplete}
          />
        )
      default:
        return <div>Invalid step</div>
    }
  }

  const totalSteps = 7
  const percentage = Math.round(((state.currentStep - 1) / totalSteps) * 100)

  return (
    <div className="min-h-screen bg-bg-subtle py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Wizard Step (60% width on large screens) */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-border p-6 sm:p-8 shadow-sm">
          {/* Progress Bar & Dots */}
          <div className="mb-6 space-y-3">
            <div className="flex justify-between items-center text-[10px] uppercase font-bold text-text-secondary">
              <span>FocusTax Wizard</span>
              <span className="text-brand">Step {state.currentStep} of {totalSteps} ({percentage}% complete)</span>
            </div>
            
            {/* Dots representation */}
            <div className="flex items-center space-x-2">
              {Array.from({ length: totalSteps }).map((_, i) => {
                const stepNum = i + 1
                const isActive = state.currentStep === stepNum
                const isCompleted = state.completedSteps.includes(stepNum)
                return (
                  <div
                    key={stepNum}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-8 bg-brand'
                        : isCompleted
                          ? 'w-3 bg-success'
                          : 'w-3 bg-border'
                    }`}
                  />
                )
              })}
            </div>
            <div className="w-full bg-border rounded-full h-1 overflow-hidden">
              <div 
                className="bg-brand h-1 rounded-full transition-all duration-500" 
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          {/* Form Step rendering */}
          <div className="mt-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={state.currentStep}
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -30, opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
              >
                {renderCurrentStep()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right Side: Tax Preview Panel (40% width on large screens) */}
        <div className="lg:col-span-5 lg:sticky lg:top-8 h-auto lg:h-[calc(100vh-4rem)]">
          <TaxPreviewPanel state={state} />
        </div>
      </div>
    </div>
  )
}
