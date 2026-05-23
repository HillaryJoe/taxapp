import { createContext, useState, useCallback } from 'react';

export const CalculatorContext = createContext();

const initialState = {
  age: null,
  city: null,
  monthlyInhand: null,
  hasPF: null,
  monthlyPF: 0,
  hasTDS: null,
  monthlyTDS: 0,
  hasHRA: null,
  monthlyHRAReceived: 0,
  monthlyBasicSalary: 0,
  isRenting: null,
  monthlyRent: 0,
  pf80C: 0,
  licPremium: 0,
  ppfContribution: 0,
  elssInvestment: 0,
  nscInvestment: 0,
  taxSavingFD: 0,
  homeLoanPrincipal: 0,
  tuitionFees: 0,
  hasSelfHealthInsurance: null,
  selfInsurancePremium: 0,
  hasParentsInsurance: null,
  parentsInsurancePremium: 0,
  parentsAreSenior: null,
  hasHomeLoan: null,
  homeLoanInterestAnnual: 0,
  homePropertyType: null,
  rentalIncomeAnnual: 0,
  employerNPSMonthly: 0,
  selfNPSAnnual: 0,
  hasInterestIncome: null,
  savingsInterestAnnual: 0,
  fdInterestAnnual: 0,
  hasProfessionalTax: null,
  professionalTaxAnnual: 0,
  currentStep: 1,
  completedSteps: [],
};

export function CalculatorProvider({ children }) {
  const [state, setState] = useState(initialState);

  const updateField = useCallback((field, value) => {
    setState(prev => ({
      ...prev,
      [field]: value,
    }));
  }, []);

  const updateStep = useCallback((step) => {
    setState(prev => ({
      ...prev,
      currentStep: step,
      completedSteps: prev.completedSteps.includes(step)
        ? prev.completedSteps
        : [...prev.completedSteps, step],
    }));
  }, []);

  const reset = useCallback(() => {
    setState(initialState);
  }, []);

  const value = {
    state,
    updateField,
    updateStep,
    reset,
  };

  return (
    <CalculatorContext.Provider value={value}>
      {children}
    </CalculatorContext.Provider>
  );
}
