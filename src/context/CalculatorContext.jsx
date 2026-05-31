import { createContext, useContext, useReducer } from 'react'

// ─── Initial State (§14 State Management Schema) ───────────────────────────
const initialState = {
  // Step 1 — Profile
  age: null,                      // "below60" | "60to79" | "80plus"
  city: null,                     // "metro" | "nonmetro"
  cityName: '',                   // display name

  // Step 2 — Salary
  monthlyInhand: null,            // ₹ number
  hasPF: null,                    // boolean
  monthlyPF: 0,                   // ₹ number
  hasTDS: null,                   // boolean
  monthlyTDS: 0,                  // ₹ number

  // Step 3 — HRA
  hasHRA: null,                   // boolean | "unsure"
  monthlyHRAReceived: 0,          // ₹ number
  monthlyBasicSalary: 0,          // ₹ number
  isRenting: null,                // boolean
  monthlyRent: 0,                 // ₹ number

  // Step 4 — 80C
  licPremium: 0,                  // ₹ annual
  ppfContribution: 0,             // ₹ annual
  elssInvestment: 0,              // ₹ annual
  nscInvestment: 0,               // ₹ annual
  taxSavingFD: 0,                 // ₹ annual
  homeLoanPrincipal: 0,           // ₹ annual (80C portion)
  tuitionFees: 0,                 // ₹ annual

  // Step 5 — 80D
  hasSelfHealthInsurance: null,   // boolean
  selfInsurancePremium: 0,        // ₹ annual
  hasParentsInsurance: null,      // boolean
  parentsInsurancePremium: 0,     // ₹ annual
  parentsAreSenior: null,         // boolean

  // Step 6 — Home Loan
  hasHomeLoan: null,              // boolean
  homeLoanInterestAnnual: 0,      // ₹ annual
  homePropertyType: null,         // "self_occupied" | "let_out"
  rentalIncomeAnnual: 0,          // ₹ annual (if let_out)

  // Step 7 — NPS & Other
  hasEmployerNPS: null,           // boolean
  employerNPSMonthly: 0,          // ₹ monthly
  hasSelfNPS: null,               // boolean
  selfNPSAnnual: 0,               // ₹ annual (80CCD1B)
  hasInterestIncome: null,        // boolean
  savingsInterestAnnual: 0,       // ₹ annual
  fdInterestAnnual: 0,            // ₹ annual
  hasProfessionalTax: null,       // boolean | "unknown"
  professionalTaxAnnual: 0,       // ₹ annual (max 2500)

  // UI State
  currentStep: 1,
  completedSteps: [],
}

// ─── Reducer ────────────────────────────────────────────────────────────────
function calculatorReducer(state, action) {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.field]: action.value }

    case 'SET_FIELDS':
      return { ...state, ...action.fields }

    case 'SET_STEP':
      return { ...state, currentStep: action.step }

    case 'COMPLETE_STEP': {
      const completedSteps = state.completedSteps.includes(action.step)
        ? state.completedSteps
        : [...state.completedSteps, action.step]
      return { ...state, completedSteps }
    }

    case 'RESET':
      return { ...initialState }

    default:
      return state
  }
}

// ─── Context ─────────────────────────────────────────────────────────────────
const CalculatorContext = createContext(null)

export function CalculatorProvider({ children }) {
  const [state, dispatch] = useReducer(calculatorReducer, initialState)

  return (
    <CalculatorContext.Provider value={{ state, dispatch }}>
      {children}
    </CalculatorContext.Provider>
  )
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useCalculator() {
  const ctx = useContext(CalculatorContext)
  if (!ctx) throw new Error('useCalculator must be used within CalculatorProvider')
  return ctx
}

export { initialState }
